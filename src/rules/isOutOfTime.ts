import type { Seat } from "../shared/Seat";
import type { GameState } from "./GameState";
import { turnDeadlineOf } from "./turnDeadlineOf";

export function isOutOfTime(state: GameState, by: Seat, receivedAt: number): boolean {
  if (state.timedOutSeats.includes(by)) {
    return true;
  }
  const deadline = turnDeadlineOf(state);
  return by === state.turn && deadline !== null && receivedAt >= deadline;
}
