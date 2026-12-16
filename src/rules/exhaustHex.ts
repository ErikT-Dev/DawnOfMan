import type { HexKey } from "../shared/HexKey";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { SETTLEMENT_LEVELS } from "../shared/SETTLEMENT_LEVELS";
import { changeTribe } from "./changeTribe";
import type { ExhaustAction } from "./ExhaustAction";
import { EXHAUST_COST } from "./EXHAUST_COST";
import { EXHAUSTION_COUNTERS } from "./EXHAUSTION_COUNTERS";
import { exhaustionCountersOnMap } from "./exhaustionCountersOnMap";
import type { GameState } from "./GameState";
import { isConnectedToUnit } from "./isConnectedToUnit";
import { isConnectedToSettlement } from "./isConnectedToSettlement";
import { isUnlocked } from "./isUnlocked";
import { techEffectsOf } from "./techEffectsOf";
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
  opportunityCost: number,
): ReasonCode | undefined {
  if (!isUnlocked(tribe, "hex exhaustion")) {
    return "not_unlocked";
  }
  const hexRejection = findHexRejection(state, tribe, at);
  if (hexRejection !== undefined) {
    return hexRejection;
  }
  if (exhaustionCountersOnMap(state, tribe.seat) >= EXHAUSTION_COUNTERS) {
    return "limit_reached";
  }
  const canPay =
    tribe.action >= EXHAUST_COST.action && tribe.resources.Opportunity >= opportunityCost;
  return canPay ? undefined : "cannot_pay";
}

function otherSettlementsExtraCost(state: GameState, tribe: Tribe, at: HexKey): number {
  return state.tribes
    .filter((other) => other.seat !== tribe.seat && isConnectedToSettlement(other, at, SETTLEMENT_LEVELS))
    .flatMap((other) => techEffectsOf(other))
    .reduce((total, effect) => (effect.kind === "settlement_exhaust_cost" ? total + effect.amount : total), 0);
}

function exhaustingTribe(state: GameState, tribe: Tribe, at: HexKey): Result<Tribe, ReasonCode> {
  const isFree =
    tribe.traditions["Free exhaustion"] > 0 ||
    techEffectsOf(tribe).some((effect) => effect.kind === "free_exhaustion");
  const opportunityCost = isFree
    ? 0
    : EXHAUST_COST.opportunity +
      EXHAUST_COST.opportunityPerCounterOnMap * exhaustionCountersOnMap(state, tribe.seat) +
      otherSettlementsExtraCost(state, tribe, at);
  const rejection = findExhaustRejection(state, tribe, at, opportunityCost);
  if (rejection !== undefined) {
    return { ok: false, error: rejection };
  }
  return {
    ok: true,
    value: {
      ...tribe,
      action: tribe.action - EXHAUST_COST.action,
      exhaustionCounters: tribe.exhaustionCounters - 1,
      resources: { ...tribe.resources, Opportunity: tribe.resources.Opportunity - opportunityCost },
    },
  };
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
