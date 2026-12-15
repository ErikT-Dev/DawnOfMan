import type { HeldCard } from "../shared/HeldCard";
import { ageOfCompleteCards } from "./ageOfCompleteCards";
import type { Tribe } from "./Tribe";

export function completeCard(tribe: Tribe, held: HeldCard): Tribe {
  const complete = [...tribe.complete, held];
  return {
    ...tribe,
    cards: tribe.cards.filter(({ card }) => card !== held.card),
    complete,
    age: Math.max(tribe.age, ageOfCompleteCards(complete.map(({ card }) => card))),
  };
}
