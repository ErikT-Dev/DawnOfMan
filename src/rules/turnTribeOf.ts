import type { GameState } from "./GameState";
import type { Tribe } from "./Tribe";

export function turnTribeOf(state: GameState): Tribe {
  const tribe = state.tribes.find((candidate) => candidate.seat === state.turn);
  if (tribe === undefined) {
    throw new Error(`seat ${String(state.turn)} has no tribe`);
  }
  return tribe;
}
