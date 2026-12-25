import { ageOfCard } from "../shared/ageOfCard";

export function ageOfCompleteCards(complete: ReadonlyArray<number>): number {
  return complete.reduce((highest, card) => Math.max(highest, ageOfCard(card)), 0);
}
