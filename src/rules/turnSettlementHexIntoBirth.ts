import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { SETTLEMENT_HEX_USES } from "./SETTLEMENT_HEX_USES";
import type { Tribe } from "./Tribe";
import type { UseAbilityAction } from "./UseAbilityAction";
import { withAbilityUsed } from "./withAbilityUsed";

export function turnSettlementHexIntoBirth(
  tribe: Tribe,
  action: UseAbilityAction,
): Result<Tribe, ReasonCode> {
  const uses = tribe.abilitiesUsed.filter((tech) => tech === action.tech).length;
  if (uses >= SETTLEMENT_HEX_USES) {
    return { ok: false, error: "limit_reached" };
  }
  const { at } = action;
  if (at === undefined || !tribe.settlements.some((settlement) => settlement.at === at)) {
    return { ok: false, error: "invalid_choice" };
  }
  return {
    ok: true,
    value: withAbilityUsed({ ...tribe, settlementBirthHex: at }, action.tech),
  };
}
