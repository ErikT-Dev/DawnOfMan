import { cardTechsOf } from "../shared/cardTechsOf";
import type { CardTech } from "../shared/CardTech";
import type { TribeView } from "../shared/TribeView";

export function techsToDiscover(tribe: TribeView): ReadonlyArray<CardTech> {
  return tribe.cards.flatMap((held) =>
    cardTechsOf(held.card).filter((tech) => !held.discovered.includes(tech.name)),
  );
}
