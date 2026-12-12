import type { HexKey } from "../shared/HexKey";
import { HEXES } from "./HEXES";
import { hexDistance } from "./hexDistance";
import { hexNeighbours } from "./hexNeighbours";
import { ISLAND_CENTRE } from "./ISLAND_CENTRE";
import type { Rng } from "./Rng";

type CoastWave = {
  readonly alongX: number;
  readonly alongY: number;
};

type ShapePlace = {
  readonly at: HexKey;
  readonly isReachable: boolean;
  readonly neighbours: ReadonlyArray<number>;
  readonly fromCentre: number;
  readonly length: number;
  readonly turns: ReadonlyArray<readonly [number, number]>;
};

const FARTHEST_REACH = 7;
const FEWEST_COAST_DISTANCES = 3;
const HEX_WIDTH = Math.sqrt(3);
const HEX_ROW_HEIGHT = 1.5;
const WAVES = [2, 3, 4, 5] as const;
const WAVE_HEIGHTS = [0.05, 0.1, 0.08, 0.06] as const;
const MOST_SHAPE_ATTEMPTS = 1000;

function positionsWithin(distance: number): ReadonlyArray<HexKey> {
  const steps = Array.from(Array(2 * distance + 1).keys(), (index) => index - distance);
  return steps
    .flatMap((q) => steps.map((r): HexKey => `${q},${r}`))
    .filter((at) => hexDistance(ISLAND_CENTRE, at) <= distance);
}

function turnedBy(wave: number, cosine: number, sine: number): readonly [number, number] {
  return Array.from(Array(wave - 1).keys()).reduce<readonly [number, number]>(
    ([turnedCosine, turnedSine]) => [
      turnedCosine * cosine - turnedSine * sine,
      turnedCosine * sine + turnedSine * cosine,
    ],
    [cosine, sine],
  );
}

function shapePlaces(): ReadonlyArray<ShapePlace> {
  const places = positionsWithin(FARTHEST_REACH + 1);
  return places.map((at) => {
    const [q = 0, r = 0] = at.split(",").map(Number);
    const x = HEX_WIDTH * (q + r / 2);
    const y = HEX_ROW_HEIGHT * r;
    const length = Math.sqrt(x * x + y * y);
    const fromCentre = hexDistance(ISLAND_CENTRE, at);
    return {
      at,
      isReachable: fromCentre <= FARTHEST_REACH,
      neighbours: hexNeighbours(at).flatMap((next) => {
        const index = places.indexOf(next);
        return index < 0 ? [] : [index];
      }),
      fromCentre,
      length,
      turns: WAVES.map((wave) =>
        length === 0 ? ([0, 0] as const) : turnedBy(wave, x / length, y / length),
      ),
    };
  });
}

const SHAPE_PLACES = shapePlaces();
const CENTRE_INDEX = SHAPE_PLACES.findIndex(({ fromCentre }) => fromCentre === 0);
const OPEN_SEA_INDEX = SHAPE_PLACES.findIndex(({ isReachable }) => !isReachable);

function drawCoastWaves(rng: Rng): ReadonlyArray<CoastWave> {
  return WAVE_HEIGHTS.map((height) => ({
    alongX: (2 * rng() - 1) * height,
    alongY: (2 * rng() - 1) * height,
  }));
}

function shareOfCoastReach(index: number, waves: ReadonlyArray<CoastWave>): number {
  const place = SHAPE_PLACES[index];
  const reach = waves.reduce((sum, wave, waveIndex) => {
    const [cosine = 0, sine = 0] = place?.turns[waveIndex] ?? [];
    return sum + wave.alongX * cosine + wave.alongY * sine;
  }, 1);
  return (place?.length ?? 0) / reach;
}

function drawShape(rng: Rng, mustHold: ReadonlyArray<HexKey>): ReadonlyArray<number> {
  const waves = drawCoastWaves(rng);
  const shares = SHAPE_PLACES.flatMap((place, index) =>
    place.isReachable
      ? [
          {
            index,
            share: mustHold.includes(place.at) ? 0 : shareOfCoastReach(index, waves),
          },
        ]
      : [],
  );
  return [...shares]
    .sort((first, second) => first.share - second.share)
    .slice(0, HEXES.length)
    .map(({ index }) => index);
}

function reachedCount(start: number, canEnter: ReadonlyArray<boolean>): number {
  let reached = Array.from(SHAPE_PLACES.keys(), (index) => index === start);
  let frontier: ReadonlyArray<number> = [start];
  let count = 1;
  while (frontier.length > 0) {
    const seen = reached;
    const next = [
      ...new Set(frontier.flatMap((index) => SHAPE_PLACES[index]?.neighbours ?? [])),
    ].filter((index) => canEnter[index] === true && seen[index] !== true);
    reached = reached.map((isReached, index) => isReached || next.includes(index));
    frontier = next;
    count += next.length;
  }
  return count;
}

function isWholeWithUnevenCoast(shape: ReadonlyArray<number>): boolean {
  const onIsland = Array.from(SHAPE_PLACES.keys(), (index) => shape.includes(index));
  const coastDistances = new Set(
    shape
      .filter((index) =>
        (SHAPE_PLACES[index]?.neighbours ?? []).some((next) => onIsland[next] !== true),
      )
      .map((index) => SHAPE_PLACES[index]?.fromCentre),
  );
  const openSea = onIsland.map((isOnIsland) => !isOnIsland);
  return (
    coastDistances.size >= FEWEST_COAST_DISTANCES &&
    reachedCount(CENTRE_INDEX, onIsland) === shape.length &&
    reachedCount(OPEN_SEA_INDEX, openSea) === SHAPE_PLACES.length - shape.length
  );
}

export function createIslandShape(
  rng: Rng,
  mustHold: ReadonlyArray<HexKey>,
): ReadonlyArray<HexKey> {
  for (let attempt = 0; attempt < MOST_SHAPE_ATTEMPTS; attempt += 1) {
    const shape = drawShape(rng, mustHold);
    if (isWholeWithUnevenCoast(shape)) {
      return shape.map((index) => SHAPE_PLACES[index]?.at ?? ISLAND_CENTRE);
    }
  }
  throw new Error(`no whole island shape in ${String(MOST_SHAPE_ATTEMPTS)} attempts`);
}
