import type { CardTech } from "./CardTech";
import { DISCOVERY_CARDS } from "./DISCOVERY_CARDS";

export function cardTechsOf(card: number): ReadonlyArray<CardTech> {
  const found = DISCOVERY_CARDS.find((candidate) => candidate.card === card);
  if (found === undefined) {
    throw new Error(`card ${String(card)} is not in data/cards.yaml`);
  }
  return found.techs;
}
