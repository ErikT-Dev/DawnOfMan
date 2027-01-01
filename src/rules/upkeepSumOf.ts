import { FOOD_PER_UNIT } from "../shared/FOOD_PER_UNIT";
import type { UpkeepSum } from "../shared/UpkeepSum";
import type { TechEffect } from "./TechEffect";
import type { Tribe } from "./Tribe";
import { upkeepCostOf } from "./upkeepCostOf";
import { upkeepPartsOf } from "./upkeepPartsOf";
import { upkeepPartsSumOf } from "./upkeepPartsSumOf";

export function upkeepSumOf(tribe: Tribe, effects: ReadonlyArray<TechEffect>): UpkeepSum {
  const parts = upkeepPartsOf(tribe, effects);
  const foodForUnits = tribe.units.length * FOOD_PER_UNIT;
  const forLevel = upkeepCostOf(tribe, effects);
  return {
    parts,
    partsAddUpTo: upkeepPartsSumOf(parts),
    foodForUnits,
    total: { ...forLevel, Food: forLevel.Food + foodForUnits },
  };
}
