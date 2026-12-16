import type { CardTech } from "./CardTech";
import { DISCOVERY_CARDS } from "./DISCOVERY_CARDS";

const TECHS_OF_CARD: ReadonlyMap<number, ReadonlyArray<CardTech>> = new Map(
  DISCOVERY_CARDS.map(({ card, techs }) => [card, techs]),
);

export function cardTechsOf(card: number): ReadonlyArray<CardTech> {
  const techs = TECHS_OF_CARD.get(card);
  if (techs === undefined) {
    throw new Error(`card ${String(card)} is not in data/cards.yaml`);
  }
  return techs;
}
