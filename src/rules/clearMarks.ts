import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { changeTribe } from "./changeTribe";
import type { ClearMarksAction } from "./ClearMarksAction";
import { CLEAR_MARKS_COST } from "../shared/CLEAR_MARKS_COST";
import type { GameState } from "./GameState";
import type { Tribe } from "./Tribe";

function clearedTribe(tribe: Tribe): Result<Tribe, ReasonCode> {
  if (tribe.markedBoxes.length === 0) {
    return { ok: false, error: "box_marked" };
  }
  if (tribe.experience < CLEAR_MARKS_COST) {
    return { ok: false, error: "cannot_pay" };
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
