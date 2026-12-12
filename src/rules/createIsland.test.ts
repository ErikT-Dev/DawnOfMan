import { describe, expect, it } from "vitest";
import type { HexKey } from "../shared/HexKey";
import type { LandType } from "../shared/LandType";
import { createIsland } from "./createIsland";
import { createSeededRng } from "./createSeededRng";
import { HEXES } from "./HEXES";
import { hexDistance } from "./hexDistance";
import type { MapHex } from "./MapHex";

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

function neighboursOf(at: HexKey): ReadonlyArray<HexKey> {
  const [q = 0, r = 0] = at.split(",").map(Number);
  const steps = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
    [1, -1],
    [-1, 1],
  ] as const;
  return steps.map(([stepQ, stepR]): HexKey => `${q + stepQ},${r + stepR}`);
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
  const steps = Array.from(Array(2 * reach + 1).keys(), (index) => index - reach);
  return steps
    .flatMap((q) => steps.map((r): HexKey => `${q},${r}`))
    .filter((at) => hexDistance(CENTRE, at) <= reach);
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
    const [q = 0, r = 0] = hex.at.split(",").map(Number);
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
  const laid = island.map((hex) => ({ hex: hex.hex, land: hex.land }));
  return [
    JSON.stringify(laid) === JSON.stringify(HEXES) ? "" : "not the 84 hexes",
    new Set(island.map((hex) => hex.at)).size === HEXES.length ? "" : "hexes share a place",
    island.some((hex) => hex.at === CENTRE) ? "" : "no hex on the centre",
    island.every((hex) => !hex.isFaceUp) ? "" : "a hex face up",
  ].filter((problem) => problem !== "");
}

const ISLANDS = SEEDS.map((seed) => ({ seed, island: createIsland(createSeededRng(seed)) }));

function failuresOf(check: (island: Island) => ReadonlyArray<string>): ReadonlyArray<string> {
  return ISLANDS.flatMap(({ seed, island }) =>
    check(island).map((problem) => `seed ${String(seed)}: ${problem}`),
  );
}

describe("createIsland", () => {
  it("lays all 84 hexes face down on different places around the centre", () => {
    expect(failuresOf(laidProblems)).toEqual([]);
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

  it("makes the same island from the same seed and different islands from different seeds", () => {
    expect(createIsland(createSeededRng(5))).toEqual(createIsland(createSeededRng(5)));
    const shapes = new Set(ISLANDS.map(({ island }) => island.map((hex) => hex.at).join(" ")));
    const layouts = new Set(
      ISLANDS.map(({ island }) => island.map((hex) => `${hex.at}${hex.land}`).join(" ")),
    );
    expect(shapes.size).toBeGreaterThan(900);
    expect(layouts.size).toBe(ISLANDS.length);
  });
});
