import { describe, expect, it } from "vitest";
import type { HexKey } from "../shared/HexKey";
import { createMatch } from "./createMatch";
import { createMatchSetup } from "./createMatchSetup";
import { hexDistance } from "./hexDistance";
import { LANDS_NO_UNIT_ENTERS } from "./LANDS_NO_UNIT_ENTERS";
import { PLAYER_COUNTS } from "./PLAYER_COUNTS";
import { PLAYER_COLOURS } from "../shared/PLAYER_COLOURS";

function permutationsOf(items: ReadonlyArray<number>): ReadonlyArray<ReadonlyArray<number>> {
  if (items.length <= 1) {
    return [items];
  }
  return items.flatMap((item) =>
    permutationsOf(items.filter((other) => other !== item)).map((rest) => [item, ...rest]),
  );
}

const CENTRE: HexKey = "0,0";
const SEED = 1;

function startHexesOf(players: 2 | 3 | 4): ReadonlyArray<ReadonlyArray<HexKey>> {
  return createMatch(players, SEED, 0).state.tribes.map((tribe) => tribe.units.map((unit) => unit.at));
}

function isConnected(positions: ReadonlyArray<HexKey>): boolean {
  const reached = new Set<HexKey>([CENTRE]);
  const queue: HexKey[] = [CENTRE];
  for (let next = queue.shift(); next !== undefined; next = queue.shift()) {
    const from = next;
    const neighbours = positions.filter((at) => !reached.has(at) && hexDistance(from, at) === 1);
    neighbours.forEach((at) => reached.add(at));
    queue.push(...neighbours);
  }
  return reached.size === positions.length;
}

describe("createMatch", () => {
  it("lays all 84 hexes on distinct places of one island around the centre", () => {
    const hexes = createMatch(2, SEED, 0).state.hexes;
    const positions = hexes.map((hex) => hex.at);
    expect(hexes.map((hex) => hex.hex)).toEqual(Array.from({ length: 84 }, (entry, index) => index + 1));
    expect(new Set(positions).size).toBe(84);
    expect(isConnected(positions)).toBe(true);
  });

  it.each(PLAYER_COUNTS)(
    "puts a Human of its player on every face-up hex and every other hex face down for %i players",
    (players) => {
      const failures = Array.from({ length: 200 }, (entry, seed) => seed).filter((seed) => {
        const { hexes, tribes } = createMatch(players, seed, 0).state;
        const faceUp = hexes.filter((hex) => hex.isFaceUp).map((hex) => hex.at);
        const unitPlaces = tribes.flatMap((tribe) => tribe.units.map((unit) => unit.at));
        return (
          faceUp.length !== 2 * players ||
          unitPlaces.length !== faceUp.length ||
          !unitPlaces.every((at) => faceUp.includes(at))
        );
      });
      expect(failures).toEqual([]);
    },
  );

  it("draws a new island for every seed", () => {
    const islands = new Set(
      [1, 2, 3].map((seed) => JSON.stringify(createMatch(2, seed, 0).state.hexes)),
    );
    expect(islands.size).toBe(3);
  });

  it.each(PLAYER_COUNTS)("gives each of %i players 2 Humans on their start hexes and Action 2", (players) => {
    const state = createMatch(players, SEED, 0).state;
    expect(state.round).toBe(1);
    expect(state.turn).toBe(1);
    expect(state.tribes.map((tribe) => tribe.seat)).toEqual(
      Array.from({ length: players }, (entry, index) => index + 1),
    );
    for (const tribe of state.tribes) {
      expect([tribe.actionCount, tribe.action]).toEqual([2, 2]);
      expect(tribe.units.map((unit) => [unit.kind, unit.movesUsed, unit.isTapped])).toEqual([
        ["Human", 0, false],
        ["Human", 0, false],
      ]);
    }
  });

  it("puts start hexes on land a unit may enter", () => {
    const state = createMatch(4, SEED, 0).state;
    const startHexes = startHexesOf(4).flat();
    const lands = startHexes.map((at) => state.hexes.find((hex) => hex.at === at)?.land);
    expect(lands.every((land) => land !== undefined && !LANDS_NO_UNIT_ENTERS.includes(land))).toBe(
      true,
    );
  });

  it("places each pair of start hexes 4 and 5 from the centre and 7 apart", () => {
    for (const [near, far] of startHexesOf(4)) {
      expect([near, far].map((at) => hexDistance(CENTRE, at ?? CENTRE))).toEqual([4, 5]);
      expect(hexDistance(near ?? CENTRE, far ?? CENTRE)).toBe(7);
    }
  });

  it("keeps every start hex at least 3 from the start hexes of other players", () => {
    const pairs = startHexesOf(4);
    const distancesToOthers = pairs.flatMap((pair, seatIndex) =>
      pair.flatMap((at) =>
        pairs
          .filter((otherPair, otherIndex) => otherIndex !== seatIndex)
          .flat()
          .map((other) => hexDistance(at, other)),
      ),
    );
    expect(Math.min(...distancesToOthers)).toBeGreaterThanOrEqual(3);
  });

  it("gives every tribe the starting values of the setup", () => {
    for (const tribe of createMatchSetup(3, SEED, 0).state.tribes) {
      expect(tribe).toMatchObject({
        food: 3,
        foodLimit: 6,
        health: 8,
        healthLimit: 8,
        resources: { Opportunity: 0, Skill: 0, Culture: 0, Morale: 0, Production: 1, Idea: 0, Birth: 0 },
        resourceLimit: 6,
        influenceCount: 1,
        influence: 1,
        strength: 0,
        boxTenUses: 0,
        experience: 0,
        markedBoxes: [],
        craft: 0,
        exhaustionCounters: 3,
        victoryPoints: 0,
        age: 0,
        homeTerrain: null,
        cards: [],
        unlocked: [],
      });
    }
  });

  it("runs the first player's summer morning, which gives that tribe alone 1 Idea", () => {
    const { state } = createMatch(3, SEED, 0);
    const setup = createMatchSetup(3, SEED, 0).state;
    expect(state.tribes.map((tribe) => tribe.resources.Idea)).toEqual([1, 0, 0]);
    expect(state.tribes.slice(1)).toEqual(setup.tribes.slice(1));
    expect({ ...state, tribes: setup.tribes }).toEqual(setup);
  });

  it.each(PLAYER_COUNTS)("draws every turn order of %i players from some seed", (players) => {
    const orders = new Set(
      Array.from({ length: 400 }, (entry, seed) => createMatch(players, seed, 0).turnOrder.join(",")),
    );
    const everyOrder = permutationsOf([...Array(players).keys()]).map((order) => order.join(","));
    expect([...orders].sort()).toEqual(everyOrder.sort());
  });

  it("draws the same turn order from the same seed", () => {
    expect(createMatch(4, 77, 0).turnOrder).toEqual(createMatch(4, 77, 0).turnOrder);
  });

  it("gives the seats colours blue, red, purple and yellow in turn order", () => {
    const state = createMatch(4, SEED, 0).state;
    expect(state.turn).toBe(1);
    expect(state.tribes.map((tribe) => PLAYER_COLOURS[tribe.seat])).toEqual([
      "blue",
      "red",
      "purple",
      "yellow",
    ]);
  });
});
