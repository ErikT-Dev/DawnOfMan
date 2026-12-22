import type { Seat } from "../shared/Seat";
import type { GameState } from "./GameState";
import type { Tribe } from "./Tribe";

export function seatTribeOf(state: GameState, seat: Seat): Tribe {
  const tribe = state.tribes.find((candidate) => candidate.seat === seat);
  if (tribe === undefined) {
    throw new Error(`seat ${String(seat)} has no tribe`);
  }
  return tribe;
}
