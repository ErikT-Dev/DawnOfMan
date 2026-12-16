import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { ATTACK_COST } from "./ATTACK_COST";
import type { AttackAction } from "./AttackAction";
import { CONQUEST_COST } from "./CONQUEST_COST";
import { payHexCost } from "./payHexCost";
import type { Tribe } from "./Tribe";

export function payAttackCost(tribe: Tribe, attack: AttackAction): Result<Tribe, ReasonCode> {
  const paid = payHexCost(tribe, ATTACK_COST);
  return paid.ok && attack.settlement !== undefined ? payHexCost(paid.value, CONQUEST_COST) : paid;
}
