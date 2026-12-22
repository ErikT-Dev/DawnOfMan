import type { Seat } from "../shared/Seat";
import { choiceDeadlineOf } from "./choiceDeadlineOf";
import type { GameState } from "./GameState";
import { turnDeadlineOf } from "./turnDeadlineOf";

function isPastDeadline(deadline: number | null, receivedAt: number): boolean {
  return deadline !== null && receivedAt >= deadline;
}

export function isOutOfTime(state: GameState, by: Seat, receivedAt: number): boolean {
  if (state.timedOutSeats.includes(by)) {
    return true;
  }
  if (by === state.waitingChoice?.by && isPastDeadline(choiceDeadlineOf(state), receivedAt)) {
    return true;
  }
  return by === state.turn && isPastDeadline(turnDeadlineOf(state), receivedAt);
}
