import { apply } from "../../src/rules/apply.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import type { Seat } from "../../src/shared/Seat.ts";

export function withPlayersGone(
  state: GameState,
  seats: ReadonlyArray<Seat>,
  now: number,
): GameState {
  const [by] = seats;
  if (by === undefined) {
    return state;
  }
  const left = apply(state, { type: "leave_match", by, seats, receivedAt: now });
  if (!left.ok || left.value.winners !== null || left.value.turn !== state.turn) {
    throw new Error("a given match needs 2 players still in it, one of whom has the turn");
  }
  return left.value;
}
