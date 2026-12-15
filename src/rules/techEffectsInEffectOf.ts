import type { HeldCard } from "../shared/HeldCard";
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

function effectsOnCard({ discovered, mastered }: HeldCard): ReadonlyArray<string> {
  const passive = discovered.map(effectOf).filter((effect) => !effect.startsWith(MASTER_PREFIX));
  const masteredEffects = mastered
    .map(effectOf)
    .filter((effect) => effect.startsWith(MASTER_PREFIX))
    .map((effect) => effect.slice(MASTER_PREFIX.length).trimStart());
  return [...passive, ...masteredEffects];
}

export function techEffectsInEffectOf(tribe: Pick<Tribe, "cards" | "complete">): ReadonlyArray<string> {
  return [...tribe.cards, ...tribe.complete].flatMap(effectsOnCard);
}
