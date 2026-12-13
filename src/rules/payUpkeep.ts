import type { Tribe } from "./Tribe";
import { UPKEEP_COSTS } from "./UPKEEP_COSTS";
import { loseHealth } from "./loseHealth";
import { payFood } from "./payFood";
import { upkeepLevelOf } from "./upkeepLevelOf";

type UpkeepPayment = (typeof UPKEEP_COSTS)[number]["pays"];

function payOne(tribe: Tribe, payment: UpkeepPayment): Tribe {
  if (payment === "Food") {
    return payFood(tribe, 1);
  }
  if (tribe.resources[payment] === 0) {
    return loseHealth(tribe, 1);
  }
  return { ...tribe, resources: { ...tribe.resources, [payment]: tribe.resources[payment] - 1 } };
}

export function payUpkeep(tribe: Tribe): Tribe {
  const level = upkeepLevelOf(tribe);
  const paid = UPKEEP_COSTS.filter((cost) => cost.level <= level).reduce(
    (payer, cost) => payOne(payer, cost.pays),
    tribe,
  );
  return { ...paid, units: paid.units.map((unit) => ({ ...unit, isTapped: false })) };
}
