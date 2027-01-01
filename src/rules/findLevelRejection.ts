import type { ReasonCode } from "../shared/ReasonCode";
import type { SettlementLevel } from "../shared/SettlementLevel";
import { isUnlocked } from "./isUnlocked";
import type { SettlementAction } from "./SettlementAction";
import type { Tribe } from "./Tribe";

export function findLevelRejection(
  tribe: Tribe,
  action: SettlementAction,
  level: SettlementLevel | null,
): ReasonCode | undefined {
  if (action.type === "rebuild") {
    return tribe.lostSettlements.includes(action.level) ? undefined : "invalid_choice";
  }
  return level === null || isUnlocked(tribe, level) ? undefined : "not_unlocked";
}
