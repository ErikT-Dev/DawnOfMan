import type { TechEffect } from "./TechEffect";
import { techEffectsOf } from "./techEffectsOf";
import type { Tribe } from "./Tribe";

export function techBonusOf(
  tribe: Pick<Tribe, "cards" | "complete">,
  kind: "food_limit" | "resource_limit" | "lower_upkeep_level" | "strength",
  effects: ReadonlyArray<TechEffect> = techEffectsOf(tribe),
): number {
  return effects.reduce(
    (bonus, effect) => (effect.kind === kind ? bonus + effect.amount : bonus),
    0,
  );
}
