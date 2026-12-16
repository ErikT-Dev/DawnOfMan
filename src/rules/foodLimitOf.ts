import { techBonusOf } from "./techBonusOf";
import { TRADITION_EFFECTS } from "./TRADITION_EFFECTS";
import type { Tribe } from "./Tribe";

export function foodLimitOf(tribe: Pick<Tribe, "foodLimit" | "cards" | "complete" | "traditions">): number {
  return (
    tribe.foodLimit +
    techBonusOf(tribe, "food_limit") +
    tribe.traditions["Better storage"] * TRADITION_EFFECTS.foodLimit
  );
}
