import type { SettlementLevel } from "../shared/SettlementLevel";
import type { Tribe } from "./Tribe";

export function settlementCountsOf({
  settlements,
}: Pick<Tribe, "settlements">): Readonly<Record<SettlementLevel, number>> {
  return {
    settlement: settlements.filter(({ level }) => level === "settlement").length,
    village: settlements.filter(({ level }) => level === "village").length,
    city: settlements.filter(({ level }) => level === "city").length,
  };
}
