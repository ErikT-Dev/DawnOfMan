import type { GameState } from "./GameState";

export type DealtCards = Pick<
  GameState,
  "decks" | "deckInPlay" | "cardRow" | "discards" | "cardsTaken" | "events" | "eventDeck" | "eventDiscards" | "eventShuffleSeed"
>;
