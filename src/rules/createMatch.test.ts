import { describe, expect, it } from "vitest";
import type { HexKey } from "../shared/HexKey";
import { createMatch } from "./createMatch";
import { hexDistance } from "./hexDistance";
import { LANDS_NO_UNIT_ENTERS } from "./LANDS_NO_UNIT_ENTERS";
import { PLAYER_COUNTS } from "./PLAYER_COUNTS";

const CENTRE: HexKey = "0,0";

function startHexesOf(players: 2 | 3 | 4): ReadonlyArray<ReadonlyArray<HexKey>> {
  return createMatch(players).tribes.map((tribe) => tribe.units.map((unit) => unit.at));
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
  it("lays all 84 hexes face up on distinct places of one island around the centre", () => {
    const hexes = createMatch(2).hexes;
    const positions = hexes.map((hex) => hex.at);
    expect(hexes.map((hex) => hex.hex)).toEqual(Array.from({ length: 84 }, (entry, index) => index + 1));
    expect(new Set(positions).size).toBe(84);
    expect(hexes.every((hex) => hex.isFaceUp)).toBe(true);
    expect(isConnected(positions)).toBe(true);
  });

  it.each(PLAYER_COUNTS)("gives each of %i players 2 Humans on their start hexes and Action 2", (players) => {
    const state = createMatch(players);
    expect(state.round).toBe(1);
    expect(state.turn).toBe(1);
    expect(state.tribes.map((tribe) => tribe.seat)).toEqual(
      Array.from({ length: players }, (entry, index) => index + 1),
    );
    for (const tribe of state.tribes) {
      expect(tribe.action).toBe(2);
      expect(tribe.units.map((unit) => [unit.kind, unit.movesUsed])).toEqual([
        ["Human", 0],
        ["Human", 0],
      ]);
    }
  });

  it("puts start hexes on land a unit may enter", () => {
    const state = createMatch(4);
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
});
