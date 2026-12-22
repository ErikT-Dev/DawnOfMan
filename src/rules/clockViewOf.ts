import type { ClockView } from "../shared/ClockView";
import type { GameState } from "./GameState";
import { turnDeadlineOf } from "./turnDeadlineOf";
import { turnFreeTimeMsOf } from "./turnFreeTimeMsOf";

export function clockViewOf(state: GameState): ClockView | null {
  const { usedMs, runningSince } = state.turnClock;
  const deadline = turnDeadlineOf(state);
  if (state.winners !== null || runningSince === null || deadline === null) {
    return null;
  }
  return {
    kind: "turn",
    seat: state.turn,
    deadline,
    freeTimeEndsAt: runningSince + turnFreeTimeMsOf(state.round) - usedMs,
  };
}
