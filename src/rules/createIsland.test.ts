import { describe, expect, it } from "vitest";
import type { HexKey } from "../shared/HexKey";
import { FARTHEST_ISLAND_REACH } from "../shared/FARTHEST_ISLAND_REACH";
import type { LandType } from "../shared/LandType";
import { createIsland } from "./createIsland";
import { createMatchSetup } from "./createMatchSetup";
import { createSeededRng } from "./createSeededRng";
import type { GameState } from "./GameState";
import { HEXES } from "./HEXES";
import type { Island as MadeIsland } from "./Island";
import { LANDS_NO_UNIT_ENTERS } from "./LANDS_NO_UNIT_ENTERS";
import type { MapHex } from "./MapHex";
import { openHexProblems } from "./testing/openHexProblems";
import { PLAYER_COUNTS } from "./PLAYER_COUNTS";
import type { PlayerCount } from "./PlayerCount";
import type { StartHexes } from "./StartHexes";

type Island = ReadonlyArray<MapHex>;

const SEEDS = Array.from(Array(1000).keys(), (index) => index * 7919 + 1);
const CENTRE: HexKey = "0,0";
const POCKET_LANDS: ReadonlyArray<LandType> = [
  "Forest",
  "Highlands",
  "Jungle",
  "Meadows",
  "Shrublands",
  "Taiga",
  "Tundra",
  "Wetlands",
];

const AXIALS = new Map<HexKey, readonly [number, number]>();
const NEIGHBOURS = new Map<HexKey, ReadonlyArray<HexKey>>();
const PLACES_AROUND = new Map<number, ReadonlyArray<HexKey>>();
const STEPS = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
  [1, -1],
  [-1, 1],
] as const;

function axialOf(at: HexKey): readonly [number, number] {
  const known = AXIALS.get(at);
  if (known !== undefined) {
    return known;
  }
  const [q = 0, r = 0] = at.split(",").map(Number);
  const axial = [q, r] as const;
  AXIALS.set(at, axial);
  return axial;
}

function hexDistance(from: HexKey, to: HexKey): number {
  const [fromQ, fromR] = axialOf(from);
  const [toQ, toR] = axialOf(to);
  const stepsQ = toQ - fromQ;
  const stepsR = toR - fromR;
  return Math.max(Math.abs(stepsQ), Math.abs(stepsR), Math.abs(stepsQ + stepsR));
}

function neighboursOf(at: HexKey): ReadonlyArray<HexKey> {
  const known = NEIGHBOURS.get(at);
  if (known !== undefined) {
    return known;
  }
  const [q, r] = axialOf(at);
  const neighbours = STEPS.map(([stepQ, stepR]): HexKey => `${q + stepQ},${r + stepR}`);
  NEIGHBOURS.set(at, neighbours);
  return neighbours;
}

function groupsOf(places: ReadonlyArray<HexKey>): ReadonlyArray<ReadonlyArray<HexKey>> {
  const left = new Set(places);
  const groups: Array<ReadonlyArray<HexKey>> = [];
  for (const start of places) {
    if (left.delete(start)) {
      const group = [start];
      for (let index = 0; index < group.length; index += 1) {
        group.push(...neighboursOf(group[index] ?? start).filter((next) => left.delete(next)));
      }
      groups.push(group);
    }
  }
  return groups;
}

function coastOf(island: Island): ReadonlyArray<HexKey> {
  const onIsland = new Set(island.map((hex) => hex.at));
  return island
    .map((hex) => hex.at)
    .filter((at) => neighboursOf(at).some((next) => !onIsland.has(next)));
}

function placesAround(reach: number): ReadonlyArray<HexKey> {
  const known = PLACES_AROUND.get(reach);
  if (known !== undefined) {
    return known;
  }
  const steps = Array.from(Array(2 * reach + 1).keys(), (index) => index - reach);
  const places = steps
    .flatMap((q) => steps.map((r): HexKey => `${q},${r}`))
    .filter((at) => hexDistance(CENTRE, at) <= reach);
  PLACES_AROUND.set(reach, places);
  return places;
}

function hasNoGaps(island: Island): boolean {
  const onIsland = new Set(island.map((hex) => hex.at));
  const reach = Math.max(...island.map((hex) => hexDistance(CENTRE, hex.at))) + 1;
  const water = placesAround(reach).filter((at) => !onIsland.has(at));
  const groups = groupsOf(water);
  return groups.length === 1 && groups[0]?.some((at) => hexDistance(CENTRE, at) === reach) === true;
}

function widthToHeight(island: Island): number {
  const centres = island.map((hex) => {
    const [q, r] = axialOf(hex.at);
    return [Math.sqrt(3) * (q + r / 2), 1.5 * r] as const;
  });
  const xs = centres.map(([x]) => x);
  const ys = centres.map(([, y]) => y);
  const width = Math.max(...xs) - Math.min(...xs) + Math.sqrt(3);
  const height = Math.max(...ys) - Math.min(...ys) + 2;
  return width / height;
}

function placesOf(island: Island, land: LandType): ReadonlyArray<HexKey> {
  return island.filter((hex) => hex.land === land).map((hex) => hex.at);
}

function shapeProblems(island: Island): ReadonlyArray<string> {
  const ratio = widthToHeight(island);
  const coastDistances = new Set(
    coastOf(island).map((at) => hexDistance(CENTRE, at)),
  );
  return [
    groupsOf(island.map((hex) => hex.at)).length === 1 ? "" : "not one piece",
    hasNoGaps(island) ? "" : "has a gap",
    ratio >= 0.8 && ratio <= 1.25 ? "" : `width to height ${ratio.toFixed(2)}`,
    coastDistances.size >= 3 ? "" : "even coast",
  ].filter((problem) => problem !== "");
}

function pocketProblems(island: Island): ReadonlyArray<string> {
  return POCKET_LANDS.flatMap((land) => {
    const places = placesOf(island, land);
    const sizes = groupsOf(places).map((pocket) => pocket.length);
    const farthest = Math.max(...places.flatMap((from) => places.map((to) => hexDistance(from, to))));
    return [
      sizes.length >= 2 && sizes.length <= 4 ? "" : `${land} in ${String(sizes.length)} pockets`,
      Math.max(...sizes) <= 5 ? "" : `${land} pocket of ${String(Math.max(...sizes))}`,
      farthest >= 5 ? "" : `${land} pockets within ${String(farthest)} hexes`,
    ].filter((problem) => problem !== "");
  });
}

function mountainAndSeaProblems(island: Island): ReadonlyArray<string> {
  const [first = CENTRE, second = CENTRE] = placesOf(island, "Mountain Belt");
  const seas = placesOf(island, "Sea");
  const coast = coastOf(island);
  return [
    neighboursOf(first).includes(second) ? "" : "Mountain Belt hexes not neighbours",
    coast.includes(first) || coast.includes(second) ? "Mountain Belt on coast" : "",
    seas.length === 4 && seas.every((at) => coast.includes(at)) ? "" : "Sea inland",
  ].filter((problem) => problem !== "");
}

function laidProblems(island: Island): ReadonlyArray<string> {
  const laid = island.map((hex) => ({
    hex: hex.hex,
    land: hex.land,
    forage: hex.forage,
    extra: hex.extra,
  }));
  return [
    JSON.stringify(laid) === JSON.stringify(HEXES) ? "" : "not the 84 hexes",
    new Set(island.map((hex) => hex.at)).size === HEXES.length ? "" : "hexes share a place",
    island.some((hex) => hex.at === CENTRE) ? "" : "no hex on the centre",
  ].filter((problem) => problem !== "");
}

function distancesFrom(from: HexKey, others: ReadonlyArray<HexKey>): string {
  return others
    .map((to) => hexDistance(from, to))
    .sort((first, second) => first - second)
    .join(",");
}

function othersOf(made: MadeIsland, seat: number): ReadonlyArray<HexKey> {
  return made.startHexes.filter((hexes) => hexes !== made.startHexes[seat]).flat();
}

function hasUsableNeighbour(island: Island, at: HexKey): boolean {
  const around = neighboursOf(at);
  return island.some((hex) => around.includes(hex.at) && !LANDS_NO_UNIT_ENTERS.includes(hex.land));
}

function startProblems(made: MadeIsland, players: PlayerCount): ReadonlyArray<string> {
  const lands = new Map(made.hexes.map((hex) => [hex.at, hex.land]));
  const sameStart = made.startHexes.map(([near, far], seat) => {
    const others = othersOf(made, seat);
    return `${distancesFrom(near, others)} / ${distancesFrom(far, others)}`;
  });
  const perPlayer = made.startHexes.flatMap(([near, far], seat) => {
    const others = othersOf(made, seat);
    const player = `player ${String(seat + 1)}`;
    return [
      [near, far].every((at) => lands.has(at)) ? "" : `${player} starts off the island`,
      [near, far].some((at) => lands.get(at) === "Mountain Belt" || lands.get(at) === "Sea")
        ? `${player} starts on Mountain Belt or Sea`
        : "",
      hexDistance(CENTRE, near) === 4 && hexDistance(CENTRE, far) === 5
        ? ""
        : `${player} starts not 4 and 5 from the centre`,
      hexDistance(near, far) === 7 ? "" : `${player} start hexes not 7 apart`,
      others.every((at) => hexDistance(near, at) >= 3 && hexDistance(far, at) >= 3)
        ? ""
        : `${player} within 2 of another player`,
      [near, far].every((at) => hasUsableNeighbour(made.hexes, at))
        ? ""
        : `${player} starts with only Mountain Belt and Sea around it`,
    ];
  });
  return [
    made.startHexes.length === players ? "" : `${String(made.startHexes.length)} starts`,
    new Set(sameStart).size === 1 ? "" : `distances differ: ${sameStart.join(" | ")}`,
    ...perPlayer,
  ].filter((problem) => problem !== "");
}

function startHexesIn(state: GameState): ReadonlyArray<StartHexes> {
  return state.tribes.map(({ units: [near, far] }) => [near?.at ?? CENTRE, far?.at ?? CENTRE]);
}

const MADE = PLAYER_COUNTS.flatMap((players) =>
  SEEDS.map((seed) => {
    const { state } = createMatchSetup(players, seed, 0);
    return { seed, players, state, made: { hexes: state.hexes, startHexes: startHexesIn(state) } };
  }),
);
const ISLANDS = MADE.map(({ seed, players, made }) => ({ seed, players, island: made.hexes }));

function failuresOf(check: (island: Island) => ReadonlyArray<string>): ReadonlyArray<string> {
  return ISLANDS.flatMap(({ seed, players, island }) =>
    check(island).map((problem) => `${String(players)} players, seed ${String(seed)}: ${problem}`),
  );
}

describe("createIsland", () => {
  it("lays all 84 hexes on different places around the centre", () => {
    expect(failuresOf(laidProblems)).toEqual([]);
  });

  it("keeps every island within the reach that the fog covers", () => {
    const failures = failuresOf((island) =>
      island
        .filter(({ at }) => hexDistance(CENTRE, at) > FARTHEST_ISLAND_REACH)
        .map(({ at }) => `${at} lies outside the fog`),
    );
    expect(failures).toEqual([]);
  });

  it("turns the start hexes face up and 1 hex next to each that its Human could enter", () => {
    const failures = MADE.flatMap(({ seed, players, state }) =>
      openHexProblems(state).map(
        (problem) => `${String(players)} players, seed ${String(seed)}: ${problem}`,
      ),
    );
    expect(failures).toEqual([]);
  });

  it("makes one piece without gaps about as wide as tall with an uneven coast", () => {
    expect(failuresOf(shapeProblems)).toEqual([]);
  });

  it("splits every land type into 2 to 4 spread pockets of 1 to 5 hexes that never touch", () => {
    expect(failuresOf(pocketProblems)).toEqual([]);
  });

  it("places the Mountain Belt inland as neighbours and every Sea hex on the open sea", () => {
    expect(failuresOf(mountainAndSeaProblems)).toEqual([]);
  });

  it("gives every player start hexes that meet every distance rule for 2 3 and 4 players", () => {
    const failures = MADE.flatMap(({ seed, players, made }) =>
      startProblems(made, players).map(
        (problem) => `${String(players)} players, seed ${String(seed)}: ${problem}`,
      ),
    );
    expect(failures).toEqual([]);
  });

  it("turns and mirrors the start hexes so they differ between seeds", () => {
    PLAYER_COUNTS.forEach((players) => {
      const starts = new Set(
        MADE.filter((island) => island.players === players).map(({ made }) =>
          JSON.stringify(made.startHexes),
        ),
      );
      expect(starts.size).toBeGreaterThanOrEqual(12);
    });
  });

  it("makes the same island from the same seed and different islands from different seeds", () => {
    expect(createIsland(3, createSeededRng(5))).toEqual(createIsland(3, createSeededRng(5)));
    const shapes = new Set(ISLANDS.map(({ island }) => island.map((hex) => hex.at).join(" ")));
    const layouts = new Set(
      ISLANDS.map(({ island }) => island.map((hex) => `${hex.at}${hex.land}`).join(" ")),
    );
    expect(shapes.size).toBeGreaterThan(ISLANDS.length * 0.9);
    expect(layouts.size).toBe(ISLANDS.length);
  });
});
