import type { UpkeepCost } from "../shared/UpkeepCost";
import type { TechEffect } from "./TechEffect";
import { techEffectsOf } from "./techEffectsOf";
import { UPKEEP_COSTS } from "../shared/UPKEEP_COSTS";
import { upkeepLevelOf } from "./upkeepLevelOf";

const NO_UPKEEP_COST: UpkeepCost = { Food: 0, Culture: 0, Opportunity: 0 };

export function upkeepCostOf(
  tribe: Parameters<typeof upkeepLevelOf>[0],
  effects: ReadonlyArray<TechEffect> = techEffectsOf(tribe),
): UpkeepCost {
  const level = upkeepLevelOf(tribe, effects);
  return UPKEEP_COSTS.filter((cost) => cost.level <= level).reduce(
    (total, { pays }) => ({ ...total, [pays]: total[pays] + 1 }),
    NO_UPKEEP_COST,
  );
}
