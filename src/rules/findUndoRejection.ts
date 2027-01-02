import type { ReasonCode } from "../shared/ReasonCode";
import type { Seat } from "../shared/Seat";
import { findTurnRejection } from "./findTurnRejection";
import type { GameState } from "./GameState";

export function findUndoRejection(state: GameState, seat: Seat): ReasonCode | undefined {
  const { steps, stopReason } = state.undoRecord;
  const turnRejection = findTurnRejection(state, seat);
  if (turnRejection !== undefined) {
    return turnRejection;
  }
  return steps.length > 0 ? undefined : (stopReason ?? "nothing_to_undo");
}
