import type { ActionCheck } from "../shared/ActionCheck";
import { checkOfAttempts } from "./checkOfAttempts";
import { connectedPlacesOf } from "./connectedPlacesOf";
import { exhaustCostOf } from "./exhaustCostOf";
import { exhaustHex } from "./exhaustHex";
import { EXHAUSTION_COUNTERS } from "./EXHAUSTION_COUNTERS";
import { exhaustionCountersOnMap } from "./exhaustionCountersOnMap";
import { findTurnRejection } from "./findTurnRejection";
import { firstRefusalOf } from "./firstRefusalOf";
import type { GameState } from "./GameState";
import { isUnlocked } from "./isUnlocked";
import type { Tribe } from "./Tribe";

export function exhaustCheckOf(state: GameState, tribe: Tribe): ActionCheck {
  const by = tribe.seat;
  return (
    firstRefusalOf([
      findTurnRejection(state, by),
      isUnlocked(tribe, "hex exhaustion") ? undefined : "not_unlocked",
      exhaustionCountersOnMap(state, by) >= EXHAUSTION_COUNTERS ? "limit_reached" : undefined,
    ]) ??
    checkOfAttempts(
      tribe,
      connectedPlacesOf(tribe).map((at) => ({
        result: exhaustHex(state, { type: "exhaust", by, at }),
        get price() {
          return exhaustCostOf(state, tribe, at);
        },
      })),
    )
  );
}
