import type { ReasonCode } from "../shared/ReasonCode";
import type { SettlementLevel } from "../shared/SettlementLevel";
import type { Tribe } from "./Tribe";

export function findPieceRejection(
  { settlements }: Pick<Tribe, "settlements">,
  level: SettlementLevel | null,
): ReasonCode | undefined {
  return settlements.some((settlement) => settlement.level === level) ? "piece_in_use" : undefined;
}
