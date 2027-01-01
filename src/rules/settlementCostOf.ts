import { BUILD_COST } from "../shared/BUILD_COST";
import type { HexEffect } from "../shared/HexEffect";
import { REBUILD_COST } from "../shared/REBUILD_COST";
import type { SettlementAction } from "./SettlementAction";

export function settlementCostOf({ type }: Pick<SettlementAction, "type">): HexEffect {
  return type === "rebuild" ? REBUILD_COST : BUILD_COST;
}
