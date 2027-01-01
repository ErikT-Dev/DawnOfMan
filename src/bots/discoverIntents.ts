import type { CardTech } from "../shared/CardTech";
import { cardTechsOf } from "../shared/cardTechsOf";
import type { DiscoverIntent } from "../shared/DiscoverIntent";
import type { TribeView } from "../shared/TribeView";

function techsLeftOf(tribe: TribeView): ReadonlyArray<CardTech> {
  return tribe.cards.flatMap((held) =>
    cardTechsOf(held.card).filter(({ name }) => !held.discovered.includes(name)),
  );
}

export function discoverIntents(tribe: TribeView): ReadonlyArray<DiscoverIntent> {
  if (tribe.resources.Idea < 1 || tribe.action < 1) {
    return [];
  }
  return techsLeftOf(tribe).map(({ name }): DiscoverIntent => ({
    type: "discover",
    techs: [name],
  }));
}
