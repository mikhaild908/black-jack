export const CARD_SUIT = {
  Club: 'Club',
  Spade: 'Spade',
  Heart: 'Heart',
  Diamond: 'Diamond',
} as const

export type CardSuit = (typeof CARD_SUIT)[keyof typeof CARD_SUIT]

export const CARD_RANK = {
  Ace: 1,
  Two: 2,
  Three: 3,
  Four: 4,
  Five: 5,
  Six: 6,
  Seven: 7,
  Eight: 8,
  Nine: 9,
  Ten: 10,
  Jack: 11,
  Queen: 12,
  King: 13,
} as const

export type CardRank = (typeof CARD_RANK)[keyof typeof CARD_RANK]

export type PlayingCard = {
  id: string
  suit: CardSuit
  rank: CardRank
}

export const CARD_SPRITE_WIDTH = 73
export const CARD_SPRITE_HEIGHT = 98

export function getRankLabel(rank: CardRank): string {
  if (rank === CARD_RANK.Ace) {
    return 'A'
  }
  if (rank === CARD_RANK.Jack) {
    return 'J'
  }
  if (rank === CARD_RANK.Queen) {
    return 'Q'
  }
  if (rank === CARD_RANK.King) {
    return 'K'
  }

  return String(rank)
}

export function getSuitLabel(suit: CardSuit): string {
  if (suit === CARD_SUIT.Club) {
    return 'C'
  }
  if (suit === CARD_SUIT.Spade) {
    return 'S'
  }
  if (suit === CARD_SUIT.Heart) {
    return 'H'
  }

  return 'D'
}

export function isRedSuit(suit: CardSuit): boolean {
  return suit === CARD_SUIT.Heart || suit === CARD_SUIT.Diamond
}

export function getSpriteOffset(card: PlayingCard): { x: number; y: number } {
  const suitOrder: Record<CardSuit, number> = {
    [CARD_SUIT.Club]: 0,
    [CARD_SUIT.Spade]: 1,
    [CARD_SUIT.Heart]: 2,
    [CARD_SUIT.Diamond]: 3,
  }

  return {
    x: (card.rank - 1) * CARD_SPRITE_WIDTH,
    y: suitOrder[card.suit] * CARD_SPRITE_HEIGHT,
  }
}