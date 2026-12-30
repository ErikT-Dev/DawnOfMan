import type { HexEffect } from "../shared/HexEffect";
import type { HexKey } from "../shared/HexKey";
import { SETTLEMENT_LEVELS } from "../shared/SETTLEMENT_LEVELS";
import { EXHAUST_COST } from "./EXHAUST_COST";
import { exhaustionCountersOnMap } from "./exhaustionCountersOnMap";
import type { GameState } from "./GameState";
import { isConnectedToSettlement } from "./isConnectedToSettlement";
import { techEffectsOf } from "./techEffectsOf";
import type { Tribe } from "./Tribe";

function otherSettlementsExtraCost(state: GameState, tribe: Tribe, at: HexKey): number {
  return state.tribes
    .filter((other) => other.seat !== tribe.seat && isConnectedToSettlement(other, at, SETTLEMENT_LEVELS))
    .flatMap((other) => techEffectsOf(other))
    .reduce((total, effect) => (effect.kind === "settlement_exhaust_cost" ? total + effect.amount : total), 0);
}

function isExhaustionFree(tribe: Tribe): boolean {
  return (
    tribe.traditions["Free exhaustion"] > 0 ||
    techEffectsOf(tribe).some((effect) => effect.kind === "free_exhaustion")
  );
}

export function exhaustCostOf(state: GameState, tribe: Tribe, at: HexKey): HexEffect {
  const opportunity = isExhaustionFree(tribe)
    ? 0
    : EXHAUST_COST.opportunity +
      EXHAUST_COST.opportunityPerCounterOnMap * exhaustionCountersOnMap(state, tribe.seat) +
      otherSettlementsExtraCost(state, tribe, at);
  return { Action: -EXHAUST_COST.action, Opportunity: -opportunity };
}
