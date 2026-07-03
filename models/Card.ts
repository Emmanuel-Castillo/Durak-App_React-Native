export type Card = {
  id: string;
  value: string;
  suit: "hearts" | "clubs" | "diamonds" | "spades";
  rank: number;
};

export type PlayedCards = {
  id: string;
  attackingCard: Card;
  defendingCard: Card | null;
};
