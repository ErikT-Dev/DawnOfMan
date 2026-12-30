import { FOOD_PER_UNIT } from "../shared/FOOD_PER_UNIT";
import { payFood } from "./payFood";
import type { Tribe } from "./Tribe";

export function payForFeeding(tribe: Tribe): Tribe {
  return payFood(tribe, tribe.units.length * FOOD_PER_UNIT);
}
