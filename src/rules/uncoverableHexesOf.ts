import type { HexKey } from "../shared/HexKey";
import type { GameState } from "./GameState";
import { hexNeighbours } from "./hexNeighbours";
import { isFaceDownAt } from "./isFaceDownAt";
import type { Scouting } from "./Scouting";
import { scoutedHexCountOf } from "./scoutedHexCountOf";
import type { Tribe } from "./Tribe";

export function uncoverableHexesOf(
  state: GameState,
  tribe: Tribe,
  { unit, opened }: Scouting,
): ReadonlyArray<HexKey> {
  return opened.length < scoutedHexCountOf(tribe)
    ? hexNeighbours(unit).filter((at) => isFaceDownAt(state, at))
    : [];
}
