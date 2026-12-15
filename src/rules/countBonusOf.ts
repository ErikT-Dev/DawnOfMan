import type { CountCondition } from "./CountCondition";
import { techEffectsOf } from "./techEffectsOf";
import type { Tribe } from "./Tribe";

type CountedTribe = Pick<Tribe, "units" | "cards" | "complete">;

function isConditionMet(tribe: CountedTribe, condition: CountCondition): boolean {
  switch (condition.kind) {
    case "always":
      return true;
    case "units":
      return tribe.units.filter((unit) => unit.kind === condition.unit).length >= condition.count;
    case "settlement":
      return false;
  }
}

export function countBonusOf(tribe: CountedTribe, count: "action_count" | "influence_count"): number {
  return techEffectsOf(tribe).reduce(
    (bonus, effect) =>
      effect.kind === count && isConditionMet(tribe, effect.condition) ? bonus + effect.amount : bonus,
    0,
  );
}
