import { cardTechsOf } from "../shared/cardTechsOf";
import type { HeldCard } from "../shared/HeldCard";
import { masteringsOf } from "../shared/masteringsOf";

export function isTechMasterable(held: HeldCard, tech: string): boolean {
  const cardTech = cardTechsOf(held.card).find(({ name }) => name === tech);
  if (cardTech === undefined || !held.discovered.includes(tech)) {
    return false;
  }
  const masteredSoFar = held.mastered.filter((name) => name === tech).length;
  return masteredSoFar < masteringsOf(cardTech, held.chosen[tech]);
}
