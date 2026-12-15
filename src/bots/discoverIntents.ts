import type { CardTech } from "../shared/CardTech";
import { cardTechsOf } from "../shared/cardTechsOf";
import type { GameIntent } from "../shared/GameIntent";
import type { TribeView } from "../shared/TribeView";

function techsLeftOf(tribe: TribeView): ReadonlyArray<CardTech> {
  return tribe.cards.flatMap((held) =>
    cardTechsOf(held.card).filter(({ name }) => !held.discovered.includes(name)),
  );
}

function techSets(techs: ReadonlyArray<CardTech>): ReadonlyArray<ReadonlyArray<CardTech>> {
  if (techs.length === 1) {
    return [techs];
  }
  return techs.flatMap((first, index) => techs.slice(index + 1).map((second) => [first, second]));
}

export function discoverIntents(tribe: TribeView): ReadonlyArray<GameIntent> {
  if (tribe.resources.Idea < 1 || tribe.action < 1) {
    return [];
  }
  return techSets(techsLeftOf(tribe)).map((techs): GameIntent => ({
    type: "discover",
    techs: techs.map(({ name }) => name),
  }));
}
