import { techBonusOf } from "./techBonusOf";
import type { TechEffect } from "./TechEffect";
import { techEffectsOf } from "./techEffectsOf";
import { TRADITION_EFFECTS } from "./TRADITION_EFFECTS";
import type { Tribe } from "./Tribe";

export function foodLimitOf(
  tribe: Pick<Tribe, "foodLimit" | "cards" | "complete" | "traditions">,
  effects: ReadonlyArray<TechEffect> = techEffectsOf(tribe),
): number {
  return (
    tribe.foodLimit +
    techBonusOf(tribe, "food_limit", effects) +
    tribe.traditions["Better storage"] * TRADITION_EFFECTS.foodLimit
  );
}
