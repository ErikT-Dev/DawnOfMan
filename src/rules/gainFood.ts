import { foodLimitOf } from "./foodLimitOf";
import type { Tribe } from "./Tribe";

export function gainFood(tribe: Tribe, amount: number): Tribe {
  return { ...tribe, food: Math.min(foodLimitOf(tribe), tribe.food + amount) };
}
