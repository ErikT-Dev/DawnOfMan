import { describe, expect, it } from "vitest";
import { createStateFromGiven } from "./createStateFromGiven";
import { viewFor } from "./viewFor";

const STATE = createStateFromGiven({
  round: 2,
  turn: 2,
  hexes: [
    { at: "0,0", hex: 2 },
    { at: "1,0", hex: 12, faceDown: true },
    { at: "3,0", hex: 4 },
  ],
  tribes: {
    1: { units: [{ at: "0,0", movesUsed: 1 }], action: 0 },
    2: {
      units: [{ kind: "Leader", at: "3,0", isTapped: true }],
      food: 5,
      resources: { Skill: 2 },
      markedBoxes: [1, 3],
      cards: [{ card: 1, discovered: ["Learning"] }],
      unlocked: ["trade"],
    },
  },
});

describe("viewFor", () => {
  it("shows the player their seat, state version, round and whose turn it is", () => {
    const view = viewFor(STATE, 1, 7);
    expect([view.seat, view.stateVersion, view.round, view.turn]).toEqual([1, 7, 2, 2]);
  });

  it("shows every player the whole board of every tribe", () => {
    const expected = STATE.tribes;
    expect(viewFor(STATE, 1, 0).tribes).toEqual(expected);
    expect(viewFor(STATE, 2, 0).tribes).toEqual(expected);
    expect(viewFor(STATE, 2, 0).tribes[0]?.units).toEqual([
      { kind: "Human", at: "0,0", movesUsed: 1, isTapped: false },
    ]);
  });

  it("shows face-up hexes with their number and land type and leaves out face-down hexes", () => {
    expect(viewFor(STATE, 2, 0).hexes).toEqual([
      { at: "0,0", hex: 2, land: "Forest" },
      { at: "3,0", hex: 4, land: "Wetlands" },
    ]);
  });
});
