import type { HexKey } from "../shared/HexKey";
import type { EscapePath } from "./EscapePath";
import type { GameState } from "./GameState";
import { hexNeighbours } from "./hexNeighbours";
import { isEscapePathFree } from "./isEscapePathFree";
import { straightLineOf } from "./straightLineOf";
import type { Tribe } from "./Tribe";

function escapePathsFrom(at: HexKey): ReadonlyArray<EscapePath> {
  return hexNeighbours(at).flatMap((first) =>
    hexNeighbours(first)
      .filter((second) => second !== at)
      .map((second): EscapePath => [first, second]),
  );
}

export function freeEscapePaths(
  state: GameState,
  tribe: Tribe,
  at: HexKey,
  attackerAt: HexKey,
): ReadonlyArray<EscapePath> {
  const freeLines = hexNeighbours(at)
    .filter((first) => first !== attackerAt)
    .map((first) => straightLineOf(at, first))
    .filter((path) => isEscapePathFree(state, tribe, at, path));
  if (freeLines.length > 0) {
    return freeLines;
  }
  return escapePathsFrom(at).filter((path) => isEscapePathFree(state, tribe, at, path));
}
