import { describe, expect, it } from "vitest";
import { createMatch } from "./createMatch";
import { createStateFromGiven } from "./createStateFromGiven";

describe("createStateFromGiven", () => {
  it("makes the starting match of 2 players when nothing is given", () => {
    expect(createStateFromGiven({})).toEqual(createMatch(2, 1).state);
  });

  it("makes the starting match of the given seed", () => {
    expect(createStateFromGiven({ players: 3, seed: 9 })).toEqual(createMatch(3, 9).state);
  });

  it("uses the given map, and no units for tribes without given units", () => {
    const state = createStateFromGiven({
      hexes: [
        { at: "0,0", hex: 2 },
        { at: "1,0", hex: 81, faceDown: true },
      ],
    });
    expect(state.hexes).toEqual([
      { at: "0,0", hex: 2, land: "Forest", isFaceUp: true },
      { at: "1,0", hex: 81, land: "Sea", isFaceUp: false },
    ]);
    expect(state.tribes.map(({ seat, actionCount, action, units }) => [seat, actionCount, action, units])).toEqual([
      [1, 0, 0, []],
      [2, 0, 0, []],
    ]);
  });

  it("keeps the start units on the placeholder island for tribes without given units", () => {
    const state = createStateFromGiven({ players: 4, round: 3, turn: 2, tribes: { 1: { action: 1 } } });
    const start = createMatch(4, 1).state;
    expect([state.round, state.turn]).toEqual([3, 2]);
    expect(state.tribes[0]).toEqual({ ...start.tribes[0], action: 1 });
    expect(state.tribes.slice(1)).toEqual(start.tribes.slice(1));
  });

  it("gives units their kind, moves used and tapping, an untapped Human with no moves used by default", () => {
    const state = createStateFromGiven({
      hexes: [{ at: "0,0", hex: 2 }],
      tribes: {
        2: { units: [{ at: "0,0" }, { kind: "Leader", at: "1,0", movesUsed: 1, isTapped: true }] },
      },
    });
    expect(state.tribes[1]).toMatchObject({
      seat: 2,
      actionCount: 2,
      action: 2,
      units: [
        { kind: "Human", at: "0,0", movesUsed: 0, isTapped: false },
        { kind: "Leader", at: "1,0", movesUsed: 1, isTapped: true },
      ],
    });
  });

  it("takes the given board values and keeps the starting values of the rest", () => {
    const state = createStateFromGiven({
      tribes: {
        1: {
          food: 5,
          resources: { Skill: 2, Culture: 1 },
          markedBoxes: [1],
          cards: [{ card: 1, discovered: ["Learning"] }],
          unlocked: ["crossing the sea"],
          influenceCount: 3,
        },
      },
    });
    expect(state.tribes[0]).toMatchObject({
      food: 5,
      foodLimit: 6,
      health: 8,
      resources: { Opportunity: 0, Skill: 2, Culture: 1, Morale: 0, Production: 0, Idea: 0, Birth: 0 },
      markedBoxes: [1],
      cards: [{ card: 1, discovered: ["Learning"] }],
      unlocked: ["crossing the sea"],
      influenceCount: 3,
      influence: 3,
    });
  });

  it("refuses a hex number that is not in the hex data", () => {
    expect(() => createStateFromGiven({ hexes: [{ at: "0,0", hex: 85 }] })).toThrow(/hex 85/u);
  });

  it("refuses a tribe or turn for a seat that is not in the match", () => {
    expect(() => createStateFromGiven({ tribes: { 3: {} } })).toThrow(/seat 3/u);
    expect(() => createStateFromGiven({ turn: 4 })).toThrow(/seat 4/u);
  });
});
