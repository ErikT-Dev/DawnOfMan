import type { HexKey } from "../shared/HexKey";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { changeTribe } from "./changeTribe";
import type { GameState } from "./GameState";
import { isConnectedToUnit } from "./isConnectedToUnit";
import { isUnlocked } from "./isUnlocked";
import { payHexCost } from "./payHexCost";
import { recoverCostOf } from "./recoverCostOf";
import type { RecoverAction } from "./RecoverAction";
import type { Tribe } from "./Tribe";

function findRecoverRejection(state: GameState, tribe: Tribe, at: HexKey): ReasonCode | undefined {
  if (!isUnlocked(tribe, "hex recovery")) {
    return "not_unlocked";
  }
  if (!isConnectedToUnit(tribe, at)) {
    return "not_neighbouring";
  }
  return state.hexes.some((hex) => hex.at === at && hex.exhaustedBy !== null)
    ? undefined
    : "invalid_choice";
}

function recoveringTribe(state: GameState, tribe: Tribe, at: HexKey): Result<Tribe, ReasonCode> {
  const rejection = findRecoverRejection(state, tribe, at);
  return rejection === undefined
    ? payHexCost(tribe, recoverCostOf(tribe))
    : { ok: false, error: rejection };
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
