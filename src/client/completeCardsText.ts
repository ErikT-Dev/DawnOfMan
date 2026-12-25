import { DISCOVERY_DECKS } from "../shared/DISCOVERY_DECKS";
import type { HeldCard } from "../shared/HeldCard";

export function completeCardsText(complete: ReadonlyArray<HeldCard>): string {
  const numbers = complete.map(({ card }) => card).sort((one, other) => one - other);
  const ages = DISCOVERY_DECKS.flatMap((deck, age) => {
    const ofAge = numbers.filter((card) => deck.some((candidate) => candidate.card === card));
    return ofAge.length === 0 ? [] : [`${ofAge.join(", ")} (age ${String(age)})`];
  });
  if (ages.length === 0) {
    return "None";
  }
  return `${numbers.length === 1 ? "Card" : "Cards"} ${ages.join(" · ")}`;
}
