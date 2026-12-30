import type { HexKey } from "../shared/HexKey";
import type { ReasonCode } from "../shared/ReasonCode";
import type { SettlementLevel } from "../shared/SettlementLevel";
import type { GameState } from "./GameState";
import { hexDistance } from "./hexDistance";
import type { SettlementAction } from "./SettlementAction";

function isBlockedBySettlements(state: GameState, at: HexKey): boolean {
  return state.tribes.some((tribe) =>
    tribe.settlements.some(
      (settlement) =>
        settlement.at === at ||
        (settlement.level !== "settlement" && hexDistance(settlement.at, at) === 1),
    ),
  );
}

export function findSettlementPlaceRejection(
  state: GameState,
  action: SettlementAction,
  level: SettlementLevel | null,
): ReasonCode | undefined {
  if (action.type === "upgrade") {
    return level === null ? "cannot_build_here" : undefined;
  }
  const hex = state.hexes.find((candidate) => candidate.at === action.at);
  if (hex?.forage !== "Food") {
    return "not_a_food_hex";
  }
  return hex.exhaustedBy !== null || isBlockedBySettlements(state, action.at)
    ? "cannot_build_here"
    : undefined;
}
