import { hexNeighbours } from "../src/client/hexNeighbours";
import type { GameState } from "../src/rules/GameState";

export function withFogBesideFirstUnit(state: GameState, tiles: number): GameState {
  const unit = state.tribes.find(({ seat }) => seat === state.turn)?.units[0];
  const fog = unit === undefined ? [] : hexNeighbours(unit.at).slice(0, tiles);
  return {
    ...state,
    hexes: state.hexes.map((hex) => (fog.includes(hex.at) ? { ...hex, isFaceUp: false } : hex)),
  };
}
