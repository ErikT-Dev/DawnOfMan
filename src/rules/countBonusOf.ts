import type { CountCondition } from "./CountCondition";
import { purchasedRewardsOf } from "./purchasedRewardsOf";
import { techEffectsOf } from "./techEffectsOf";
import type { Tribe } from "./Tribe";

type CountedTribe = Pick<Tribe, "units" | "cards" | "complete" | "purchases" | "settlements">;

function isConditionMet(tribe: CountedTribe, condition: CountCondition): boolean {
  switch (condition.kind) {
    case "always":
      return true;
    case "units":
      return tribe.units.filter((unit) => unit.kind === condition.unit).length >= condition.count;
    case "settlement":
      return tribe.settlements.some((settlement) => settlement.level === condition.level);
  }
}

function purchasedCountBonusOf(
  tribe: CountedTribe,
  count: "action_count" | "influence_count",
): number {
  return purchasedRewardsOf(tribe).reduce(
    (bonus, reward) =>
      count === "influence_count" && reward.kind === "influence_count"
        ? bonus + reward.amount
        : bonus,
    0,
  );
}

export function countBonusOf(
  tribe: CountedTribe,
  count: "action_count" | "influence_count",
): number {
  return (
    purchasedCountBonusOf(tribe, count) +
    techEffectsOf(tribe).reduce(
      (bonus, effect) =>
        effect.kind === count && isConditionMet(tribe, effect.condition)
          ? bonus + effect.amount
          : bonus,
      0,
    )
  );
}
