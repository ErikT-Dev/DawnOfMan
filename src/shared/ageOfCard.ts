import { DISCOVERY_DECKS } from "./DISCOVERY_DECKS";

export function ageOfCard(card: number): number {
  const age = DISCOVERY_DECKS.findIndex((deck) =>
    deck.some((candidate) => candidate.card === card),
  );
  if (age === -1) {
    throw new Error(`card ${String(card)} is not in data/cards.yaml`);
  }
  return age;
}
