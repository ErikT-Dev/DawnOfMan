import type { HexKey } from "../shared/HexKey";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { changeTribe } from "./changeTribe";
import type { GameState } from "./GameState";
import { isConnectedToUnit } from "./isConnectedToUnit";
import { isUnlocked } from "./isUnlocked";
import { RECOVER_COST } from "./RECOVER_COST";
import type { RecoverAction } from "./RecoverAction";
import { techEffectsOf } from "./techEffectsOf";
import type { Tribe } from "./Tribe";

function cultureCostOf(tribe: Tribe): number {
  const isFree =
    tribe.traditions["Free recovery"] > 0 ||
    techEffectsOf(tribe).some((effect) => effect.kind === "free_recovery");
  return isFree ? 0 : RECOVER_COST.culture;
}

function findRecoverRejection(state: GameState, tribe: Tribe, at: HexKey): ReasonCode | undefined {
  if (!isUnlocked(tribe, "hex recovery")) {
    return "not_unlocked";
  }
  if (!isConnectedToUnit(tribe, at)) {
    return "not_neighbouring";
  }
  if (!state.hexes.some((hex) => hex.at === at && hex.exhaustedBy !== null)) {
    return "invalid_choice";
  }
  const canPay =
    tribe.influence >= RECOVER_COST.influence && tribe.resources.Culture >= cultureCostOf(tribe);
  return canPay ? undefined : "cannot_pay";
}

function recoveringTribe(state: GameState, tribe: Tribe, at: HexKey): Result<Tribe, ReasonCode> {
  const rejection = findRecoverRejection(state, tribe, at);
  if (rejection !== undefined) {
    return { ok: false, error: rejection };
  }
  return {
    ok: true,
    value: {
      ...tribe,
      influence: tribe.influence - RECOVER_COST.influence,
      resources: { ...tribe.resources, Culture: tribe.resources.Culture - cultureCostOf(tribe) },
    },
  };
}

export function recoverHex(state: GameState, action: RecoverAction): Result<GameState, ReasonCode> {
  const changed = changeTribe(state, action.by, (tribe) =>
    recoveringTribe(state, tribe, action.at),
  );
  if (!changed.ok) {
    return changed;
  }
  const owner = state.hexes.find((hex) => hex.at === action.at)?.exhaustedBy;
  const hexes = changed.value.hexes.map((hex) =>
    hex.at === action.at ? { ...hex, exhaustedBy: null, isRecovered: true } : hex,
  );
  const tribes = changed.value.tribes.map((tribe) =>
    tribe.seat === owner ? { ...tribe, exhaustionCounters: tribe.exhaustionCounters + 1 } : tribe,
  );
  return { ok: true, value: { ...changed.value, hexes, tribes } };
}
