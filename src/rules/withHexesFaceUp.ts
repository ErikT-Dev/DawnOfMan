import type { HexKey } from "../shared/HexKey";
import type { GameState } from "./GameState";

export function withHexesFaceUp(state: GameState, opened: ReadonlyArray<HexKey>): GameState {
  return {
    ...state,
    hexes: state.hexes.map((hex) => (opened.includes(hex.at) ? { ...hex, isFaceUp: true } : hex)),
  };
}
