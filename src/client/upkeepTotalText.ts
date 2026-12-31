import type { UpkeepCost } from "../shared/UpkeepCost";
import { UPKEEP_PAYMENTS } from "../shared/UPKEEP_PAYMENTS";

export function upkeepTotalText(total: UpkeepCost): string {
  return UPKEEP_PAYMENTS.filter((payment) => payment === "Food" || total[payment] > 0)
    .map((payment) => `${String(total[payment])} ${payment}`)
    .join(", ");
}
