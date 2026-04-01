import { CARD_RANK, type PlayingCard } from './cards'

export type Winner = 'Player 1' | 'Dealer' | 'Nobody'

export function drawCard(deck: PlayingCard[]): {
  card: PlayingCard | null
  nextDeck: PlayingCard[]
} {
  if (deck.length === 0) {
    return { card: null, nextDeck: [] }
  }

  const card = deck[deck.length - 1]
  return { card, nextDeck: deck.slice(0, -1) }
}

export function drawCards(deck: PlayingCard[], count: number): {
  cards: PlayingCard[]
  nextDeck: PlayingCard[]
} {
  let nextDeck = deck
  const cards: PlayingCard[] = []

  for (let i = 0; i < count; i += 1) {
    const { card, nextDeck: updatedDeck } = drawCard(nextDeck)
    nextDeck = updatedDeck

    if (!card) {
      break
    }

    cards.push(card)
  }

  return { cards, nextDeck }
}

function getBaseCardValue(card: PlayingCard): number {
  if (card.rank === CARD_RANK.Ace) {
    return 11
  }
  if (card.rank >= CARD_RANK.Jack) {
    return 10
  }

  return card.rank
}

export function getHandTotal(cards: PlayingCard[]): number {
  let total = 0
  let aceCount = 0

  for (const card of cards) {
    total += getBaseCardValue(card)
    if (card.rank === CARD_RANK.Ace) {
      aceCount += 1
    }
  }

  while (total > 21 && aceCount > 0) {
    total -= 10
    aceCount -= 1
  }

  return total
}

export function isBusted(total: number): boolean {
  return total > 21
}

export function isBlackJack(total: number): boolean {
  return total === 21
}

export function playDealerTurn(
  dealerHand: PlayingCard[],
  deck: PlayingCard[],
): { dealerHand: PlayingCard[]; nextDeck: PlayingCard[] } {
  let currentDealerHand = [...dealerHand]
  let nextDeck = deck

  while (getHandTotal(currentDealerHand) < 17) {
    const { card, nextDeck: updatedDeck } = drawCard(nextDeck)
    nextDeck = updatedDeck

    if (!card) {
      break
    }

    currentDealerHand = [...currentDealerHand, card]
  }

  return { dealerHand: currentDealerHand, nextDeck }
}

export function decideWinner(playerTotal: number, dealerTotal: number): Winner {
  if (isBusted(playerTotal)) {
    return 'Dealer'
  }
  if (isBusted(dealerTotal)) {
    return 'Player 1'
  }
  if (dealerTotal > playerTotal) {
    return 'Dealer'
  }
  if (dealerTotal === playerTotal) {
    return 'Nobody'
  }

  return 'Player 1'
}