import type { GameState } from "./GameState";
import { seatTribeOf } from "./seatTribeOf";
import type { Tribe } from "./Tribe";

export function turnTribeOf(state: GameState): Tribe {
  return seatTribeOf(state, state.turn);
}
