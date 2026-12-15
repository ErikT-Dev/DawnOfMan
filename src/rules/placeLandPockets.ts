import type { HexKey } from "../shared/HexKey";
import type { LandType } from "../shared/LandType";
import { hexNeighbours } from "./hexNeighbours";
import { pickAtRandom } from "./pickAtRandom";
import type { PlacedLand } from "./PlacedLand";
import type { Rng } from "./Rng";

type LandPlan = {
  readonly land: LandType;
  readonly hexesLeft: number;
  readonly pocketsMade: number;
};

type Placement = {
  readonly coordinates: ReadonlyArray<readonly [number, number]>;
  readonly neighbours: ReadonlyArray<ReadonlyArray<number>>;
  readonly lands: ReadonlyArray<LandType | undefined>;
  readonly plans: ReadonlyArray<LandPlan>;
};

const FEWEST_POCKETS = 2;
const MOST_POCKETS = 4;
const LARGEST_POCKET = 5;
const POCKET_SIZES = [1, 2, 3, 4, 5] as const;
const FARTHEST_SPREAD = 6;
const FEWEST_HEXES_ACROSS_A_LAND = 5;

function stepsBetween(from: readonly [number, number], to: readonly [number, number]): number {
  const stepsQ = to[0] - from[0];
  const stepsR = to[1] - from[1];
  return Math.max(Math.abs(stepsQ), Math.abs(stepsR), Math.abs(stepsQ + stepsR));
}

function canEndPocketWith(plan: LandPlan, size: number): boolean {
  const hexesAfter = plan.hexesLeft - size;
  const pocketsAfter = plan.pocketsMade + 1;
  if (size < 1 || hexesAfter < 0) {
    return false;
  }
  if (hexesAfter === 0) {
    return pocketsAfter >= FEWEST_POCKETS;
  }
  return pocketsAfter < MOST_POCKETS && hexesAfter <= LARGEST_POCKET * (MOST_POCKETS - pocketsAfter);
}

function freeNeighbourCount(placement: Placement, index: number): number {
  return (placement.neighbours[index] ?? []).filter(
    (neighbour) => placement.lands[neighbour] === undefined,
  ).length;
}

function pickMostEnclosed(
  placement: Placement,
  candidates: ReadonlyArray<number>,
  rng: Rng,
): number | undefined {
  const counts = candidates.map((index) => freeNeighbourCount(placement, index));
  const fewest = Math.min(...counts);
  return pickAtRandom(
    candidates.filter((index, position) => counts[position] === fewest),
    rng,
  );
}

function touchesLand(placement: Placement, index: number, land: LandType): boolean {
  return (placement.neighbours[index] ?? []).some((neighbour) => placement.lands[neighbour] === land);
}

function spreadFrom(placement: Placement, index: number, land: LandType): number {
  const from = placement.coordinates[index] ?? [0, 0];
  return placement.coordinates.reduce(
    (nearest, other, otherIndex) =>
      placement.lands[otherIndex] === land ? Math.min(nearest, stepsBetween(from, other)) : nearest,
    FARTHEST_SPREAD,
  );
}

type WeightedPlan = {
  readonly plan: LandPlan;
  readonly weight: number;
};

function inWeightedOrder(weighted: ReadonlyArray<WeightedPlan>, rng: Rng): ReadonlyArray<LandPlan> {
  let drawn = rng() * weighted.reduce((sum, { weight }) => sum + weight, 0);
  const chosen = weighted.findIndex(({ weight }) => {
    drawn -= weight;
    return drawn < 0;
  });
  const first = weighted[chosen < 0 ? weighted.length - 1 : chosen];
  return first === undefined
    ? []
    : [first.plan, ...inWeightedOrder(weighted.filter((other) => other !== first), rng)];
}

function plansWithRoomForAPocket(placement: Placement): ReadonlyArray<LandPlan> {
  return placement.plans.filter((plan) => POCKET_SIZES.some((size) => canEndPocketWith(plan, size)));
}

function fittingLands(placement: Placement, seed: number): ReadonlyArray<LandPlan> {
  return plansWithRoomForAPocket(placement).filter((plan) => !touchesLand(placement, seed, plan.land));
}

function fittingLandCount(
  placement: Placement,
  landsWithRoom: ReadonlyArray<LandType>,
  seed: number,
): number {
  const touchedWithRoom = (placement.neighbours[seed] ?? [])
    .map((neighbour) => placement.lands[neighbour])
    .filter((land, position, touched) => land !== undefined && landsWithRoom.includes(land) && touched.indexOf(land) === position);
  return landsWithRoom.length - touchedWithRoom.length;
}

function pickMostConstrained(placement: Placement, rng: Rng): number | undefined {
  const free = [...placement.lands.keys()].filter((index) => placement.lands[index] === undefined);
  const landsWithRoom = plansWithRoomForAPocket(placement).map(({ land }) => land);
  const choices = free.map((index) => fittingLandCount(placement, landsWithRoom, index));
  const fewest = Math.min(...choices);
  return pickMostEnclosed(
    placement,
    free.filter((index, position) => choices[position] === fewest),
    rng,
  );
}

function landsToTry(placement: Placement, seed: number, rng: Rng): ReadonlyArray<LandPlan> {
  const fitting = fittingLands(placement, seed);
  return inWeightedOrder(
    fitting.map((plan) => ({
      plan,
      weight: plan.hexesLeft * spreadFrom(placement, seed, plan.land) ** 2,
    })),
    rng,
  );
}

function growPocket(
  placement: Placement,
  seed: number,
  land: LandType,
  targetSize: number,
  rng: Rng,
): ReadonlyArray<number> {
  let pocket: ReadonlyArray<number> = [seed];
  while (pocket.length < targetSize) {
    const grown = pocket;
    const edge = [...new Set(grown.flatMap((index) => placement.neighbours[index] ?? []))].filter(
      (index) =>
        placement.lands[index] === undefined &&
        !grown.includes(index) &&
        !touchesLand(placement, index, land),
    );
    const next = pickMostEnclosed(placement, edge, rng);
    if (next === undefined) {
      return pocket;
    }
    pocket = [...pocket, next];
  }
  return pocket;
}

function withPocket(
  placement: Placement,
  plan: LandPlan,
  pocket: ReadonlyArray<number>,
): Placement {
  return {
    ...placement,
    lands: placement.lands.map((land, index) => (pocket.includes(index) ? plan.land : land)),
    plans: placement.plans.map((other) =>
      other.land === plan.land
        ? {
            ...other,
            hexesLeft: other.hexesLeft - pocket.length,
            pocketsMade: other.pocketsMade + 1,
          }
        : other,
    ),
  };
}

function pocketFor(
  placement: Placement,
  seed: number,
  plan: LandPlan,
  rng: Rng,
): ReadonlyArray<number> | undefined {
  const targetSize = pickAtRandom(
    POCKET_SIZES.filter((size) => canEndPocketWith(plan, size)),
    rng,
  );
  const pocket = growPocket(placement, seed, plan.land, targetSize ?? 1, rng);
  return canEndPocketWith(plan, pocket.length) ? pocket : undefined;
}

function placeNextPocket(placement: Placement, rng: Rng): Placement | undefined {
  const seed = pickMostConstrained(placement, rng);
  if (seed === undefined) {
    return undefined;
  }
  for (const plan of landsToTry(placement, seed, rng)) {
    const pocket = pocketFor(placement, seed, plan, rng);
    if (pocket !== undefined) {
      return withPocket(placement, plan, pocket);
    }
  }
  return undefined;
}

function isSpreadOverIsland(placement: Placement): boolean {
  return placement.plans.every(({ land }) => {
    const spots = placement.coordinates.filter((spot, index) => placement.lands[index] === land);
    return spots.some((from) =>
      spots.some((to) => stepsBetween(from, to) >= FEWEST_HEXES_ACROSS_A_LAND),
    );
  });
}

export function placeLandPockets(
  places: ReadonlyArray<HexKey>,
  hexCounts: ReadonlyArray<readonly [LandType, number]>,
  rng: Rng,
): ReadonlyArray<PlacedLand> | undefined {
  const indexOf = new Map(places.map((at, index) => [at, index]));
  let placement: Placement | undefined = {
    coordinates: places.map((at) => {
      const [q = 0, r = 0] = at.split(",").map(Number);
      return [q, r] as const;
    }),
    neighbours: places.map((at) =>
      hexNeighbours(at).flatMap((neighbour) => {
        const index = indexOf.get(neighbour);
        return index === undefined ? [] : [index];
      }),
    ),
    lands: places.map(() => undefined),
    plans: hexCounts.map(([land, hexesLeft]) => ({ land, hexesLeft, pocketsMade: 0 })),
  };
  while (placement !== undefined && placement.lands.includes(undefined)) {
    placement = placeNextPocket(placement, rng);
  }
  const lands = placement?.lands ?? [];
  return placement === undefined || !isSpreadOverIsland(placement)
    ? undefined
    : places.flatMap((at, index) => {
        const land = lands[index];
        return land === undefined ? [] : [{ at, land }];
      });
}
