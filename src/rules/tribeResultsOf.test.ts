import { describe, expect, it } from "vitest";
import type { Seat } from "../shared/Seat";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";
import type { GivenHex } from "./GivenHex";
import type { GivenTribe } from "./GivenTribe";
import { tribeResultsOf } from "./tribeResultsOf";

const HEXES: ReadonlyArray<GivenHex> = [
  { at: "0,0", hex: 2 },
  { at: "0,1", hex: 3 },
  { at: "1,1", hex: 5 },
  { at: "1,0", hex: 12 },
  { at: "3,0", hex: 26 },
  { at: "5,0", hex: 63 },
  { at: "7,0", hex: 61 },
];

const RICH_TRIBE: GivenTribe = {
  units: [{ kind: "Leader", at: "0,0" }],
  victoryPoints: 7,
  strength: 9,
  upgrades: { Action: 1, Influence: 2, Strength: 1 },
  settlements: [
    { level: "settlement", at: "0,0" },
    { level: "village", at: "0,1" },
    { level: "city", at: "1,1" },
  ],
  domesticated: [
    { kind: "animals", at: "0,1" },
    { kind: "grains", at: "1,1" },
  ],
  complete: [1, 16],
};

function matchOf(points: ReadonlyArray<number>): GameState {
  return createStateFromGiven({
    players: 4,
    round: 5,
    hexes: HEXES,
    tribes: {
      1: { units: [{ at: "1,0" }], victoryPoints: points[0] ?? 0 },
      2: { units: [{ at: "3,0" }], victoryPoints: points[1] ?? 0 },
      3: { units: [{ at: "5,0" }], victoryPoints: points[2] ?? 0 },
      4: { units: [{ at: "7,0" }], victoryPoints: points[3] ?? 0 },
    },
  });
}

function leaving(
  state: GameState,
  seats: readonly [Seat, ...ReadonlyArray<Seat>],
  receivedAt: number,
): GameState {
  const result = apply(state, { type: "leave_match", by: seats[0], seats, receivedAt });
  if (!result.ok) {
    throw new Error(result.error);
  }
  return result.value;
}

function placesIn(state: GameState): ReadonlyArray<readonly [Seat, string, number]> {
  return tribeResultsOf(state).map(({ seat, result, place }) => [seat, result, place]);
}

describe("the results of a match", () => {
  it("place the players who stayed by all their victory points, and tied players share", () => {
    const state: GameState = { ...matchOf([3, 8, 8, 5]), winners: [2, 3] };

    expect(placesIn(state)).toEqual([
      [2, "won", 1],
      [3, "won", 1],
      [4, "lost", 3],
      [1, "lost", 4],
    ]);
  });

  it("place those who left last, the first to leave behind the others, whatever their points", () => {
    const over = leaving(leaving(matchOf([1, 9, 6, 2]), [3], 1000), [2, 4], 2000);

    expect(placesIn(over)).toEqual([
      [1, "won", 1],
      [2, "left", 2],
      [4, "left", 2],
      [3, "left", 4],
    ]);
  });

  it("hold every line of the end points, also of a tribe whose pieces are gone", () => {
    const state = createStateFromGiven({
      round: 6,
      hexes: HEXES,
      tribes: { 1: RICH_TRIBE, 2: { units: [{ at: "7,0" }] } },
    });
    const influenceCount = state.tribes[0]?.influenceCount ?? 0;
    const values = {
      victoryPoints: 7,
      endPoints: {
        leader: 1,
        settlements: 3,
        villages: 2,
        cities: 3,
        domestications: 1,
        upgrades: 1,
        influence: Math.floor(influenceCount / 3),
        strength: 2,
      },
      age: 1,
      settlements: { settlement: 1, village: 1, city: 1 },
      completeCards: 2,
    };

    expect(influenceCount).toBeGreaterThanOrEqual(3);
    expect(tribeResultsOf({ ...state, winners: [1] })[0]).toEqual({
      seat: 1,
      result: "won",
      leftInRound: null,
      place: 1,
      ...values,
    });
    expect(tribeResultsOf(leaving(state, [1], 0))[1]).toEqual({
      seat: 1,
      result: "left",
      leftInRound: 6,
      place: 2,
      ...values,
    });
  });
});
