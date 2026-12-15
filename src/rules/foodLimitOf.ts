import { techBonusOf } from "./techBonusOf";
import type { Tribe } from "./Tribe";

export function foodLimitOf(tribe: Pick<Tribe, "foodLimit" | "cards" | "complete">): number {
  return tribe.foodLimit + techBonusOf(tribe, "food_limit");
}
