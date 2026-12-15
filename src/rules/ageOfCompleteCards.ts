import { DISCOVERY_DECKS } from "../shared/DISCOVERY_DECKS";

function ageOfCard(card: number): number {
  const age = DISCOVERY_DECKS.findIndex((deck) => deck.some((candidate) => candidate.card === card));
  if (age === -1) {
    throw new Error(`card ${String(card)} is not in data/cards.yaml`);
  }
  return age;
}

export function ageOfCompleteCards(complete: ReadonlyArray<number>): number {
  return complete.reduce((highest, card) => Math.max(highest, ageOfCard(card)), 0);
}
