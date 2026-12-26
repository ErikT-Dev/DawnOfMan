import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { changeTribe } from "./changeTribe";
import type { ClearMarksAction } from "./ClearMarksAction";
import { CLEAR_MARKS_COST } from "../shared/CLEAR_MARKS_COST";
import { findClearingRejection } from "./findClearingRejection";
import type { GameState } from "./GameState";
import type { Tribe } from "./Tribe";

function clearedTribe(tribe: Tribe): Result<Tribe, ReasonCode> {
  const rejection = findClearingRejection(tribe);
  if (rejection !== undefined) {
    return { ok: false, error: rejection };
  }
  return {
    ok: true,
    value: {
      ...tribe,
      experience: tribe.experience - CLEAR_MARKS_COST,
      markedBoxes: [],
      victoryPoints: tribe.victoryPoints + 1,
    },
  };
}

export function clearMarks(
  state: GameState,
  action: ClearMarksAction,
): Result<GameState, ReasonCode> {
  return changeTribe(state, action.by, clearedTribe);
}
