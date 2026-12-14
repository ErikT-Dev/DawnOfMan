import type { Seat } from "../shared/Seat";
import type { GameState } from "./GameState";
import type { Tribe } from "./Tribe";

export function updateTribe(state: GameState, seat: Seat, change: (tribe: Tribe) => Tribe): GameState {
  return {
    ...state,
    tribes: state.tribes.map((tribe) => (tribe.seat === seat ? change(tribe) : tribe)),
  };
}
