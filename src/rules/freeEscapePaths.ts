import type { HexKey } from "../shared/HexKey";
import type { EscapePath } from "./EscapePath";
import { escapeLineAway } from "./escapeLineAway";
import { escapeTechsOf } from "./escapeTechsOf";
import type { GameState } from "./GameState";
import { hexNeighbours } from "./hexNeighbours";
import { isEscapePathFree } from "./isEscapePathFree";
import { straightLineOf } from "./straightLineOf";
import type { Tribe } from "./Tribe";

type EscapeOffers = {
  readonly isLine: boolean;
  readonly paths: ReadonlyArray<EscapePath>;
};

type EscapeFrom = {
  readonly state: GameState;
  readonly tribe: Tribe;
  readonly at: HexKey;
};

function escapePathsFrom(at: HexKey): ReadonlyArray<EscapePath> {
  return hexNeighbours(at).flatMap((first) =>
    hexNeighbours(first)
      .filter((second) => second !== at)
      .map((second): EscapePath => [first, second]),
  );
}

function isFree(from: EscapeFrom, path: ReadonlyArray<HexKey>): boolean {
  return isEscapePathFree(from.state, from.tribe, from.at, path);
}

function twoHexOffers(from: EscapeFrom, attackerAt: HexKey, canChooseDirection: boolean): EscapeOffers {
  const lineAway = escapeLineAway(attackerAt, from.at);
  if (!canChooseDirection && isFree(from, lineAway)) {
    return { isLine: true, paths: [lineAway] };
  }
  const freeLines = hexNeighbours(from.at)
    .filter((first) => first !== attackerAt)
    .map((first) => straightLineOf(from.at, first))
    .filter((path) => isFree(from, path));
  if (freeLines.length > 0) {
    return { isLine: true, paths: freeLines };
  }
  return { isLine: false, paths: escapePathsFrom(from.at).filter((path) => isFree(from, path)) };
}

function thirdHexesOf(path: EscapePath, isLine: boolean): ReadonlyArray<HexKey> {
  const [first, second] = path;
  return isLine ? [straightLineOf(first, second)[1]] : hexNeighbours(second);
}

export function freeEscapePaths(
  state: GameState,
  tribe: Tribe,
  at: HexKey,
  attackerAt: HexKey,
): ReadonlyArray<ReadonlyArray<HexKey>> {
  const { canChooseDirection, hasExtraHex } = escapeTechsOf(tribe);
  const from = { state, tribe, at };
  const offers = twoHexOffers(from, attackerAt, canChooseDirection);
  if (!hasExtraHex) {
    return offers.paths;
  }
  return offers.paths.flatMap((path) => [
    path,
    ...thirdHexesOf(path, offers.isLine)
      .map((third) => [...path, third])
      .filter((longer) => isFree(from, longer)),
  ]);
}
