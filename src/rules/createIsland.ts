import type { HexKey } from "../shared/HexKey";
import type { LandType } from "../shared/LandType";
import { createIslandShape } from "./createIslandShape";
import { HEXES } from "./HEXES";
import { hexNeighbours } from "./hexNeighbours";
import type { MapHex } from "./MapHex";
import { pickAtRandom } from "./pickAtRandom";
import { placeLandPockets } from "./placeLandPockets";
import type { PlacedLand } from "./PlacedLand";
import type { Rng } from "./Rng";
import { shuffled } from "./shuffled";

const MOUNTAIN_BELT: LandType = "Mountain Belt";
const SEA: LandType = "Sea";
const MOST_ISLAND_ATTEMPTS = 1000;

function hexCountOf(land: LandType): number {
  return HEXES.filter((data) => data.land === land).length;
}

const POCKET_HEX_COUNTS = [...new Set(HEXES.map((data) => data.land))]
  .filter((land) => land !== MOUNTAIN_BELT && land !== SEA)
  .map((land): readonly [LandType, number] => [land, hexCountOf(land)]);

function coastOf(shape: ReadonlyArray<HexKey>): ReadonlyArray<HexKey> {
  const onIsland = new Set(shape);
  return shape.filter((at) => hexNeighbours(at).some((next) => !onIsland.has(next)));
}

function placeMountainAndSea(
  shape: ReadonlyArray<HexKey>,
  rng: Rng,
): ReadonlyArray<PlacedLand> | undefined {
  const coast = coastOf(shape);
  const inland = shape.filter((at) => !coast.includes(at));
  const firstMountain = pickAtRandom(
    inland.filter((at) => hexNeighbours(at).some((next) => inland.includes(next))),
    rng,
  );
  const secondMountain =
    firstMountain === undefined
      ? undefined
      : pickAtRandom(
          hexNeighbours(firstMountain).filter((next) => inland.includes(next)),
          rng,
        );
  if (firstMountain === undefined || secondMountain === undefined) {
    return undefined;
  }
  const seas = shuffled(coast, rng).slice(0, hexCountOf(SEA));
  return [
    { at: firstMountain, land: MOUNTAIN_BELT },
    { at: secondMountain, land: MOUNTAIN_BELT },
    ...seas.map((at) => ({ at, land: SEA })),
  ];
}

function placeLands(rng: Rng): ReadonlyArray<PlacedLand> | undefined {
  const shape = createIslandShape(rng);
  const mountainAndSea = placeMountainAndSea(shape, rng);
  if (mountainAndSea === undefined) {
    return undefined;
  }
  const taken = mountainAndSea.map(({ at }) => at);
  const pockets = placeLandPockets(
    shape.filter((at) => !taken.includes(at)),
    POCKET_HEX_COUNTS,
    rng,
  );
  return pockets === undefined ? undefined : [...mountainAndSea, ...pockets];
}

function laidFaceDown(lands: ReadonlyArray<PlacedLand>, rng: Rng): ReadonlyArray<MapHex> {
  const landTypes = [...new Set(HEXES.map((data) => data.land))];
  const laid = landTypes.flatMap((land) => {
      const places = lands.filter((placed) => placed.land === land).map(({ at }) => at);
      const hexes = shuffled(
        HEXES.filter((data) => data.land === land),
        rng,
      );
      return hexes.flatMap((data, index) => {
        const at = places[index];
        return at === undefined ? [] : [{ at, hex: data.hex, land, isFaceUp: false }];
      });
    });
  return [...laid].sort((first, second) => first.hex - second.hex);
}

export function createIsland(rng: Rng): ReadonlyArray<MapHex> {
  for (let attempt = 0; attempt < MOST_ISLAND_ATTEMPTS; attempt += 1) {
    const lands = placeLands(rng);
    if (lands !== undefined) {
      return laidFaceDown(lands, rng);
    }
  }
  throw new Error(`no island in ${String(MOST_ISLAND_ATTEMPTS)} attempts`);
}
