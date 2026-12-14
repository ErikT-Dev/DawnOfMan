import type { Seat } from "../shared/Seat";
import type { GameState } from "./GameState";

export function exhaustionCountersOnMap(state: GameState, seat: Seat): number {
  return state.hexes.filter((hex) => hex.exhaustedBy === seat).length;
}
