import type { Tribe } from "./Tribe";

export function gainFood(tribe: Tribe, amount: number): Tribe {
  return { ...tribe, food: Math.min(tribe.foodLimit, tribe.food + amount) };
}
