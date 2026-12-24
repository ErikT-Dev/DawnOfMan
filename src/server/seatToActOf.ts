import { clockViewOf } from "../rules/clockViewOf";
import type { GameState } from "../rules/GameState";
import type { Seat } from "../shared/Seat";

export function seatToActOf(state: GameState): Seat | null {
  if (state.winners !== null) {
    return null;
  }
  return state.waitingChoice?.by ?? clockViewOf(state)?.seat ?? null;
}
