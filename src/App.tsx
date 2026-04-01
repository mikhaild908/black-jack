import { useCallback, useMemo, useState } from 'react'
import './App.css'
import {
  decideWinner,
  drawCard,
  drawCards,
  getHandTotal,
  isBlackJack,
  isBusted,
  playDealerTurn,
  type Winner,
} from './game/blackjack'
import {
  CARD_SPRITE_HEIGHT,
  CARD_SPRITE_WIDTH,
  getSpriteOffset,
  type PlayingCard,
} from './game/cards'
import { createShuffledDeck } from './game/deck'

type RoundState = 'playing' | 'finished'

const SHUFFLE_THRESHOLD = 12

function formatWinner(winner: Winner): string {
  if (winner === 'Nobody') {
    return 'Push game. Nobody wins.'
  }

  return `${winner} won!!!`
}

function CardFace({ card }: { card: PlayingCard }) {
  const offset = getSpriteOffset(card)

  return (
    <article
      className="card sprite-card"
      aria-label={`${card.rank} of ${card.suit}`}
      style={{
        backgroundImage: 'url(/black-jack/cards.png)',
        backgroundPosition: `-${offset.x}px -${offset.y}px`,
        backgroundSize: `${CARD_SPRITE_WIDTH * 13}px ${CARD_SPRITE_HEIGHT * 4}px`,
      }}
    />
  )
}

function HiddenCard() {
  return (
    <article className="card hidden" aria-label="Hidden card">
      <span>?</span>
    </article>
  )
}

function App() {
  const [deck, setDeck] = useState<PlayingCard[]>(() => createShuffledDeck(1))
  const [playerHand, setPlayerHand] = useState<PlayingCard[]>([])
  const [dealerHand, setDealerHand] = useState<PlayingCard[]>([])
  const [roundState, setRoundState] = useState<RoundState>('finished')
  const [winnerMessage, setWinnerMessage] = useState('')
  const [tableMessage, setTableMessage] = useState('Deal a new hand to start!')

  const playerTotal = useMemo(() => getHandTotal(playerHand), [playerHand])
  const dealerTotal = useMemo(() => getHandTotal(dealerHand), [dealerHand])

  const endRound = useCallback((winner: Winner) => {
    setRoundState('finished')
    setWinnerMessage(formatWinner(winner))
    setTableMessage('Round over. Deal a new hand!')
  }, [])

  const startRound = useCallback(() => {
    let workingDeck = deck

    if (workingDeck.length <= SHUFFLE_THRESHOLD) {
      workingDeck = createShuffledDeck(1)
      setTableMessage('Shuffling... New deck on the table.')
    } else {
      setTableMessage('Hit or stand?')
    }

    const dealerDraw = drawCards(workingDeck, 1)
    const playerDraw = drawCards(dealerDraw.nextDeck, 2)

    setDeck(playerDraw.nextDeck)
    setDealerHand(dealerDraw.cards)
    setPlayerHand(playerDraw.cards)
    setWinnerMessage('')
    setRoundState('playing')

    const openingPlayerTotal = getHandTotal(playerDraw.cards)
    if (isBlackJack(openingPlayerTotal)) {
      const dealerTurn = playDealerTurn(dealerDraw.cards, playerDraw.nextDeck)
      const finalDealerTotal = getHandTotal(dealerTurn.dealerHand)
      const winner = decideWinner(openingPlayerTotal, finalDealerTotal)

      setDeck(dealerTurn.nextDeck)
      setDealerHand(dealerTurn.dealerHand)
      endRound(winner)
    }
  }, [deck, endRound])

  const stand = useCallback(
    (currentPlayerHand: PlayingCard[], currentDealerHand: PlayingCard[], currentDeck: PlayingCard[]) => {
      const dealerTurn = playDealerTurn(currentDealerHand, currentDeck)
      const finalPlayerTotal = getHandTotal(currentPlayerHand)
      const finalDealerTotal = getHandTotal(dealerTurn.dealerHand)
      const winner = decideWinner(finalPlayerTotal, finalDealerTotal)

      setDealerHand(dealerTurn.dealerHand)
      setDeck(dealerTurn.nextDeck)
      endRound(winner)
    },
    [endRound],
  )

  const handleHit = useCallback(() => {
    if (roundState !== 'playing') {
      return
    }

    const draw = drawCard(deck)
    if (!draw.card) {
      endRound('Nobody')
      return
    }

    const nextPlayerHand = [...playerHand, draw.card]
    const nextTotal = getHandTotal(nextPlayerHand)

    setDeck(draw.nextDeck)
    setPlayerHand(nextPlayerHand)

    if (isBusted(nextTotal)) {
      endRound('Dealer')
      return
    }

    if (isBlackJack(nextTotal)) {
      stand(nextPlayerHand, dealerHand, draw.nextDeck)
    }
  }, [deck, dealerHand, endRound, playerHand, roundState, stand])

  const handleStand = useCallback(() => {
    if (roundState !== 'playing') {
      return
    }

    stand(playerHand, dealerHand, deck)
  }, [dealerHand, deck, playerHand, roundState, stand])

  const dealerCardsToRender =
    roundState === 'playing' && dealerHand.length > 0 ? dealerHand.slice(0, 1) : dealerHand

  const showHiddenDealerCard = roundState === 'playing' && dealerHand.length > 0

  return (
    <main className="table-wrap">
      <header className="headline">
        <p className="chip">Casino</p>
        <h1>Blackjack</h1>
        <p>{tableMessage}</p>
      </header>

      <section className="table" aria-live="polite">
        <div className="hand-block">
          <h2>Dealer</h2>
          <p className="score">Total: {roundState === 'playing' ? '?' : dealerTotal}</p>
          <div className="hand">
            {dealerCardsToRender.map((card) => (
              <CardFace card={card} key={card.id} />
            ))}
            {showHiddenDealerCard ? <HiddenCard /> : null}
          </div>
        </div>

        <div className="hand-block">
          <h2>Player 1</h2>
          <p className="score">Total: {playerTotal}</p>
          <div className="hand">
            {playerHand.map((card) => (
              <CardFace card={card} key={card.id} />
            ))}
          </div>
        </div>

        <div className="actions" role="group" aria-label="Game controls">
          <button type="button" onClick={handleHit} disabled={roundState !== 'playing'}>
            Hit
          </button>
          <button type="button" onClick={handleStand} disabled={roundState !== 'playing'}>
            Stand
          </button>
          <button type="button" onClick={startRound}>
            New Round
          </button>
        </div>

        {winnerMessage ? <p className="winner">{winnerMessage}</p> : null}
        <p className="deck-count">Cards left in deck: {deck.length}</p>
      </section>
    </main>
  )
}

export default App
