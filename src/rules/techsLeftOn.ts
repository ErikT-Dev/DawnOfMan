import type { CardTech } from "../shared/CardTech";
import { cardTechsOf } from "../shared/cardTechsOf";
import type { HeldCard } from "../shared/HeldCard";

export function techsLeftOn(held: HeldCard): ReadonlyArray<CardTech> {
  return cardTechsOf(held.card).filter(({ name }) => !held.discovered.includes(name));
}
