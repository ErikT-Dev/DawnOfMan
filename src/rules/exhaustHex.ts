import type { HexKey } from "../shared/HexKey";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { changeTribe } from "./changeTribe";
import type { ExhaustAction } from "./ExhaustAction";
import { exhaustCostOf } from "./exhaustCostOf";
import { EXHAUSTION_COUNTERS } from "./EXHAUSTION_COUNTERS";
import { exhaustionCountersOnMap } from "./exhaustionCountersOnMap";
import type { GameState } from "./GameState";
import { isConnectedToUnit } from "./isConnectedToUnit";
import { isUnlocked } from "./isUnlocked";
import { payHexCost } from "./payHexCost";
import type { Tribe } from "./Tribe";

function findHexRejection(state: GameState, tribe: Tribe, at: HexKey): ReasonCode | undefined {
  const hex = state.hexes.find((candidate) => candidate.at === at);
  if (hex === undefined) {
    return "cannot_exhaust";
  }
  if (!hex.isFaceUp) {
    return "hex_face_down";
  }
  if (!isConnectedToUnit(tribe, at)) {
    return "not_neighbouring";
  }
  const hasSettlement = state.tribes.some((other) =>
    other.settlements.some((settlement) => settlement.at === at),
  );
  return hex.exhaustedBy === null && !hasSettlement ? undefined : "cannot_exhaust";
}

function findExhaustRejection(
  state: GameState,
  tribe: Tribe,
  at: HexKey,
): ReasonCode | undefined {
  if (!isUnlocked(tribe, "hex exhaustion")) {
    return "not_unlocked";
  }
  const hexRejection = findHexRejection(state, tribe, at);
  if (hexRejection !== undefined) {
    return hexRejection;
  }
  return exhaustionCountersOnMap(state, tribe.seat) >= EXHAUSTION_COUNTERS
    ? "limit_reached"
    : undefined;
}

function exhaustingTribe(state: GameState, tribe: Tribe, at: HexKey): Result<Tribe, ReasonCode> {
  const rejection = findExhaustRejection(state, tribe, at);
  if (rejection !== undefined) {
    return { ok: false, error: rejection };
  }
  const paid = payHexCost(tribe, exhaustCostOf(state, tribe, at));
  return paid.ok
    ? { ok: true, value: { ...paid.value, exhaustionCounters: tribe.exhaustionCounters - 1 } }
    : paid;
}

export function exhaustHex(state: GameState, action: ExhaustAction): Result<GameState, ReasonCode> {
  const changed = changeTribe(state, action.by, (tribe) =>
    exhaustingTribe(state, tribe, action.at),
  );
  if (!changed.ok) {
    return changed;
  }
  const hexes = changed.value.hexes.map((hex) =>
    hex.at === action.at ? { ...hex, exhaustedBy: action.by } : hex,
  );
  return { ok: true, value: { ...changed.value, hexes } };
}
