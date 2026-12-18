import { techBonusOf } from "./techBonusOf";
import type { TechEffect } from "./TechEffect";
import { techEffectsOf } from "./techEffectsOf";
import { TRADITION_EFFECTS } from "./TRADITION_EFFECTS";
import type { Tribe } from "./Tribe";

export function resourceLimitOf(
  tribe: Pick<Tribe, "resourceLimit" | "cards" | "complete" | "traditions">,
  effects: ReadonlyArray<TechEffect> = techEffectsOf(tribe),
): number {
  return (
    tribe.resourceLimit +
    techBonusOf(tribe, "resource_limit", effects) +
    tribe.traditions["More resources"] * TRADITION_EFFECTS.resourceLimit
  );
}
