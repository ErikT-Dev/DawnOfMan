import type { PlayerView } from "../PlayerView";

export function sampleCardsView(): Pick<
  PlayerView,
  | "deckInPlay"
  | "cardsTaken"
  | "cardRow"
  | "discards"
  | "decksLeft"
  | "events"
  | "eventDeckLeft"
  | "winners"
  | "clock"
  | "gatheringOptions"
> {
  return {
    deckInPlay: 0,
    cardsTaken: 0,
    cardRow: [4, 7, 9],
    discards: [],
    decksLeft: [18, 22, 22, 22, 22, 22, 21],
    events: ["Taiga", "Berries", "Empty"],
    eventDeckLeft: 21,
    winners: null,
    clock: null,
    gatheringOptions: [],
  };
}
