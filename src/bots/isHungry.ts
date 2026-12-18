import { FOOD_PER_UNIT } from "../shared/FOOD_PER_UNIT";
import type { TribeView } from "../shared/TribeView";

const HEALTH_KEPT_WHEN_SHORT = 5;

export function isHungry(tribe: TribeView): boolean {
  const shortfall = tribe.units.length * FOOD_PER_UNIT + tribe.upkeepCost.Food - tribe.food;
  return shortfall > 0 && tribe.health - shortfall < HEALTH_KEPT_WHEN_SHORT;
}
