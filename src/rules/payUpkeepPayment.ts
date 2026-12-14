import type { UpkeepPayment } from "../shared/UpkeepPayment";
import { loseHealth } from "./loseHealth";
import { payFood } from "./payFood";
import type { Tribe } from "./Tribe";

export function payUpkeepPayment(tribe: Tribe, payment: UpkeepPayment): Tribe {
  if (payment === "Food") {
    return payFood(tribe, 1);
  }
  if (tribe.resources[payment] === 0) {
    return loseHealth(tribe, 1);
  }
  return { ...tribe, resources: { ...tribe.resources, [payment]: tribe.resources[payment] - 1 } };
}
