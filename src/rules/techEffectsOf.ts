import { cardEffectsOf } from "./cardEffectsOf";
import type { TechEffect } from "./TechEffect";
import type { Tribe } from "./Tribe";

export function techEffectsOf(tribe: Pick<Tribe, "cards" | "complete">): ReadonlyArray<TechEffect> {
  return cardEffectsOf(tribe).flatMap(({ effects }) => effects);
}
