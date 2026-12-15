import { DISCOVERY_DECKS } from "./DISCOVERY_DECKS";
import type { Tribe } from "./Tribe";

const MASTER_PREFIX = "Master:";

function effectOf(tech: string): string {
  const found = DISCOVERY_DECKS.flat()
    .flatMap(({ techs }) => techs)
    .find(({ name }) => name === tech);
  if (found === undefined) {
    throw new Error(`the tech ${tech} is not in data/cards.yaml`);
  }
  return found.effect;
}

export function techEffectsInEffectOf(tribe: Pick<Tribe, "cards">): ReadonlyArray<string> {
  return tribe.cards
    .flatMap(({ discovered }) => discovered.map(effectOf))
    .filter((effect) => !effect.startsWith(MASTER_PREFIX));
}
