import type { UpkeepCost } from "../shared/UpkeepCost";
import type { Tribe } from "./Tribe";
import { UPKEEP_COSTS } from "./UPKEEP_COSTS";
import { upkeepLevelOf } from "./upkeepLevelOf";

const NO_UPKEEP_COST: UpkeepCost = { Food: 0, Culture: 0, Opportunity: 0 };

export function upkeepCostOf(tribe: Pick<Tribe, "units" | "strength" | "boxTenUses" | "age" | "cards" | "complete">): UpkeepCost {
  const level = upkeepLevelOf(tribe);
  return UPKEEP_COSTS.filter((cost) => cost.level <= level).reduce(
    (total, { pays }) => ({ ...total, [pays]: total[pays] + 1 }),
    NO_UPKEEP_COST,
  );
}
