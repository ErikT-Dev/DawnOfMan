import { namedTechEffectsOf } from "./namedTechEffectsOf";
import type { TechEffect } from "./TechEffect";
import type { Tribe } from "./Tribe";

export function techEffectsOf(tribe: Pick<Tribe, "cards" | "complete">): ReadonlyArray<TechEffect> {
  return namedTechEffectsOf(tribe).map(({ effect }) => effect);
}
