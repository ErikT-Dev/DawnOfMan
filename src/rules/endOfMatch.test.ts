import { describe, expect, it } from "vitest";
import type { GameAction } from "./GameAction";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";
import type { GivenMatch } from "./GivenMatch";
import { viewFor } from "./viewFor";

const HEXES = [
  { at: "0,0", hex: 2 },
  { at: "1,0", hex: 12 },
  { at: "2,0", hex: 26 },
  { at: "-1,0", hex: 16 },
  { at: "6,0", hex: 63 },
  { at: "7,0", hex: 61 },
] as const;

const TRIBES: NonNullable<GivenMatch["tribes"]> = {
  1: { units: [{ at: "1,0" }, { at: "2,0" }], food: 6, victoryPoints: 2 },
  2: { units: [{ at: "6,0" }, { at: "7,0" }], food: 6, victoryPoints: 5 },
};

function appliedInOrder(state: GameState, actions: ReadonlyArray<GameAction>): GameState {
  return actions.reduce((current, action) => {
    const result = apply(current, action);
    if (!result.ok) {
      throw new Error(result.error);
    }
    return result.value;
  }, state);
}

function lastRound(deckOfAgeSix: ReadonlyArray<number>): GameState {
  return createStateFromGiven({
    round: 30,
    hexes: HEXES,
    deckInPlay: 6,
    cardRow: [117, 121, 124],
    decks: { 6: deckOfAgeSix },
    tribes: TRIBES,
  });
}

const WHOLE_ROUND: ReadonlyArray<GameAction> = [
  { type: "end_turn", by: 1, receivedAt: 0 },
  { type: "end_turn", by: 2, receivedAt: 0 },
];

describe("the end of the match", () => {
  it("refuses every action once the match is over and names the winners in every view", () => {
    const ended = appliedInOrder(lastRound([]), WHOLE_ROUND);
    expect(apply(ended, { type: "end_turn", by: 2, receivedAt: 0 })).toEqual({ ok: false, error: "game_over" });
    expect(apply(ended, { type: "end_turn", by: 1, receivedAt: 0 })).toEqual({ ok: false, error: "game_over" });
    expect(viewFor(ended, 1, 0).winners).toEqual([2]);
    expect(viewFor(ended, 2, 0).winners).toEqual([2]);
  });

  it("goes on to the next round while the age 6 deck still holds cards", () => {
    const nextRound = appliedInOrder(lastRound([113]), WHOLE_ROUND);
    expect(nextRound.winners).toBeNull();
    expect(nextRound.round).toBe(31);
    expect(viewFor(nextRound, 1, 0).winners).toBeNull();
  });
});

describe("victory points", () => {
  it("scores nothing for the free summer Idea taken by making room in a full pool", () => {
    const state = createStateFromGiven({
      round: 2,
      turn: 2,
      hexes: HEXES,
      tribes: {
        1: { units: [{ at: "1,0" }, { at: "2,0" }], food: 6, resources: { Production: 6 } },
        2: { units: [{ at: "6,0" }, { at: "7,0" }], food: 6 },
      },
    });
    const answered = appliedInOrder(state, [
      { type: "end_turn", by: 2, receivedAt: 0 },
      { type: "make_room", by: 1, receivedAt: 0, makeRoom: "Production" },
    ]);
    const tribe = viewFor(answered, 1, 0).tribes[0];
    expect(tribe?.resources.Idea).toBe(1);
    expect(tribe?.victoryPoints).toBe(0);
  });

  it("counts a plain settlement as 1 end point and gives nothing for 3 upgrades", () => {
    const state = createStateFromGiven({
      hexes: HEXES,
      tribes: {
        1: {
          units: [{ at: "1,0" }, { at: "2,0" }],
          settlements: [{ level: "settlement", at: "0,0" }],
          upgrades: { Action: 3 },
          strength: 7,
        },
        2: { units: [{ at: "6,0" }, { at: "7,0" }] },
      },
    });
    const tribe = viewFor(state, 2, 0).tribes[0];
    expect(tribe?.influenceCount).toBe(3);
    expect(tribe?.endPoints).toBe(1 + 1 + 1);
  });
});
