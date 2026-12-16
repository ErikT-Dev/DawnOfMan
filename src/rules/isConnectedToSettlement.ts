import type { HexKey } from "../shared/HexKey";
import type { SettlementLevel } from "../shared/SettlementLevel";
import { hexDistance } from "./hexDistance";
import type { Tribe } from "./Tribe";

export function isConnectedToSettlement(
  tribe: Pick<Tribe, "settlements">,
  at: HexKey,
  levels: ReadonlyArray<SettlementLevel>,
): boolean {
  return tribe.settlements.some(
    (settlement) => levels.includes(settlement.level) && hexDistance(settlement.at, at) <= 1,
  );
}
