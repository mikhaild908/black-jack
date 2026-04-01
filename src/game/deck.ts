import { CARD_RANK, CARD_SUIT, type PlayingCard } from './cards'

export function createDeck(numberOfDecks = 1): PlayingCard[] {
  const orderedCards: PlayingCard[] = []

  for (let deckIndex = 0; deckIndex < numberOfDecks; deckIndex += 1) {
    for (let rank = CARD_RANK.Ace; rank <= CARD_RANK.King; rank += 1) {
      orderedCards.push({
        id: `${deckIndex}-club-${rank}`,
        suit: CARD_SUIT.Club,
        rank,
      })
      orderedCards.push({
        id: `${deckIndex}-spade-${rank}`,
        suit: CARD_SUIT.Spade,
        rank,
      })
      orderedCards.push({
        id: `${deckIndex}-heart-${rank}`,
        suit: CARD_SUIT.Heart,
        rank,
      })
      orderedCards.push({
        id: `${deckIndex}-diamond-${rank}`,
        suit: CARD_SUIT.Diamond,
        rank,
      })
    }
  }

  return orderedCards
}

export function shuffleDeck(cards: PlayingCard[]): PlayingCard[] {
  const shuffled = [...cards]

  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const randomIndex = Math.floor(Math.random() * (i + 1))
    const temp = shuffled[i]
    shuffled[i] = shuffled[randomIndex]
    shuffled[randomIndex] = temp
  }

  return shuffled
}

export function createShuffledDeck(numberOfDecks = 1): PlayingCard[] {
  return shuffleDeck(createDeck(numberOfDecks))
}