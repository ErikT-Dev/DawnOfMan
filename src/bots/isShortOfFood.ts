import { FOOD_PER_UNIT } from "../shared/FOOD_PER_UNIT";
import type { TribeView } from "../shared/TribeView";

export function isShortOfFood(tribe: TribeView): boolean {
  return tribe.food < tribe.units.length * FOOD_PER_UNIT + tribe.upkeepCost.Food;
}
