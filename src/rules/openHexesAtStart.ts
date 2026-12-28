import type { HexKey } from "../shared/HexKey";
import { closedTileReasonOf } from "./closedTileReasonOf";
import { createSeededRng } from "./createSeededRng";
import type { GameState } from "./GameState";
import { hexNeighbours } from "./hexNeighbours";
import { LANDS_NO_UNIT_ENTERS } from "./LANDS_NO_UNIT_ENTERS";
import { pickAtRandom } from "./pickAtRandom";
import type { Rng } from "./Rng";
import type { Tribe } from "./Tribe";

function hexToOpenNextTo(
  state: GameState,
  tribe: Tribe,
  from: HexKey,
  rng: Rng,
): HexKey | undefined {
  const around = hexNeighbours(from);
  const usable = state.hexes.filter(
    (hex) => around.includes(hex.at) && !LANDS_NO_UNIT_ENTERS.includes(hex.land),
  );
  const enterable = usable.filter(
    (hex) => closedTileReasonOf(state, { tribe, from, to: hex.at }, hex) === null,
  );
  return pickAtRandom(enterable.length > 0 ? enterable : usable, rng)?.at;
}

export function openHexesAtStart(state: GameState, seed: number): GameState {
  const rng = createSeededRng(seed);
  const opened = state.tribes.flatMap((tribe) =>
    tribe.units.map((unit) => hexToOpenNextTo(state, tribe, unit.at, rng)),
  );
  return {
    ...state,
    hexes: state.hexes.map((hex) => (opened.includes(hex.at) ? { ...hex, isFaceUp: true } : hex)),
  };
}
