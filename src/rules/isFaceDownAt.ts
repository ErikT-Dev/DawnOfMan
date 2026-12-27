import type { HexKey } from "../shared/HexKey";
import type { GameState } from "./GameState";

export function isFaceDownAt(state: GameState, at: HexKey): boolean {
  return state.hexes.some((hex) => hex.at === at && !hex.isFaceUp);
}
