import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { applyHealthAtZero } from "./applyHealthAtZero";
import { changeTribe } from "./changeTribe";
import type { GameState } from "./GameState";
import { payHexCost } from "./payHexCost";
import type { ReceiveSpiritGuidanceAction } from "./ReceiveSpiritGuidanceAction";
import { SPIRIT_GUIDANCE_COST } from "../shared/SPIRIT_GUIDANCE_COST";
import { SPIRIT_GUIDANCE_PRICES } from "../shared/SPIRIT_GUIDANCE_PRICES";
import type { Tribe } from "./Tribe";

function receivingTribe(tribe: Tribe, action: ReceiveSpiritGuidanceAction): Result<Tribe, ReasonCode> {
  if (tribe.spiritGuidance.includes(action.number)) {
    return { ok: false, error: "limit_reached" };
  }
  const paid = payHexCost(tribe, { ...SPIRIT_GUIDANCE_COST, ...SPIRIT_GUIDANCE_PRICES[action.number] });
  return paid.ok
    ? { ok: true, value: { ...paid.value, spiritGuidance: [...tribe.spiritGuidance, action.number] } }
    : paid;
}

export function receiveSpiritGuidance(
  state: GameState,
  action: ReceiveSpiritGuidanceAction,
): Result<GameState, ReasonCode> {
  const received = changeTribe(state, action.by, (tribe) => receivingTribe(tribe, action));
  return received.ok ? { ok: true, value: applyHealthAtZero(received.value, action.by) } : received;
}
