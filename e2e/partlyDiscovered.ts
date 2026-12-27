import { hexCentre } from "../src/client/hexCentre";
import type { GameState } from "../src/rules/GameState";

const DISCOVERED_REACH = 5;
const COAST_FROM_ROW = 6;

export function partlyDiscovered(state: GameState): GameState {
  const withPieces = state.tribes.flatMap((tribe) =>
    [...tribe.units, ...tribe.settlements, ...tribe.domesticated].map(({ at }) => at),
  );
  const hexes = state.hexes.map((hex) => {
    const [x, z] = hexCentre(hex.at);
    const isNearTheMiddle = Math.hypot(x, z) < DISCOVERED_REACH;
    const isOnTheNearCoast = z > COAST_FROM_ROW && x > 0;
    const isFaceUp = isNearTheMiddle || isOnTheNearCoast || withPieces.includes(hex.at);
    return { ...hex, isFaceUp };
  });
  return { ...state, hexes };
}
