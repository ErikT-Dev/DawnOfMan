import { describe, expect, it } from "vitest";
import { apply } from "../../src/rules/apply.ts";
import { createStateFromGiven } from "../../src/rules/createStateFromGiven.ts";
import type { GameAction } from "../../src/rules/GameAction.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import type { Tribe } from "../../src/rules/Tribe.ts";
import { viewFor } from "../../src/rules/viewFor.ts";
import { findUndoOfferProblems } from "./findUndoOfferProblems.ts";
import { findUndoProblems } from "./findUndoProblems.ts";
import { turnMomentsAfter } from "./turnMomentsAfter.ts";

const START = createStateFromGiven({
  hexes: [
    { at: "0,0", hex: 2 },
    { at: "1,0", hex: 12 },
    { at: "2,0", hex: 26 },
    { at: "1,-1", hex: 15, faceDown: true },
  ],
  tribes: { 1: { units: [{ at: "0,0" }] }, 2: { units: [{ at: "2,0" }] } },
});
const MOVE = { type: "move", by: 1, receivedAt: 1000, from: "0,0", to: "1,0" } as const;
const UNDO = { type: "undo", by: 1, receivedAt: 2000 } as const;

function applied(state: GameState, action: GameAction): GameState {
  const result = apply(state, action);
  if (!result.ok) {
    throw new Error(`${action.type} was rejected with ${result.error}`);
  }
  return result.value;
}

const MOVED = applied(START, MOVE);
const TAKEN_BACK = applied(MOVED, UNDO);

function withTribe(state: GameState, seat: number, change: Partial<Tribe>): GameState {
  return {
    ...state,
    tribes: state.tribes.map((tribe) => (tribe.seat === seat ? { ...tribe, ...change } : tribe)),
  };
}

function problemsWith(after: GameState): ReadonlyArray<string> {
  return findUndoProblems({ type: "move", before: START }, MOVED, after).map(
    ({ id, problem }) => `${id}: ${problem}`,
  );
}

const ANOTHER_MATCH =
  "undo-puts-everything-back: an Undo of move changed the match into another one than before the action";

describe("the simulator's checks of an Undo", () => {
  it("find nothing wrong with an action that is taken back", () => {
    expect(problemsWith(TAKEN_BACK)).toEqual([]);
  });

  it("find something the Undo did not put back", () => {
    expect(problemsWith(withTribe(TAKEN_BACK, 1, { food: 9 }))).toEqual([ANOTHER_MATCH]);
  });

  it("find a clock, an order and a count that the Undo changed wrongly", () => {
    expect(problemsWith(withTribe(TAKEN_BACK, 1, { timeBankMs: 5 }))).toEqual([
      "undo-puts-everything-back: an Undo of move changed a clock",
    ]);
    expect(problemsWith(withTribe(TAKEN_BACK, 1, { pieceOrder: [] }))).toEqual([
      "undo-puts-everything-back: an Undo of move changed a player's order",
    ]);
    expect(problemsWith({ ...TAKEN_BACK, undoRecord: MOVED.undoRecord })).toEqual([
      "undo-puts-everything-back: an Undo of move changed the count of actions taken back by other than 1",
    ]);
  });

  it("find a hex, the cards, another tribe and the round changed by an Undo", () => {
    const hexes = TAKEN_BACK.hexes.map((hex) => ({ ...hex, isFaceUp: true }));
    const known = "undo-takes-back-nothing-known: an Undo of move changed";
    expect(problemsWith({ ...TAKEN_BACK, hexes })).toEqual([
      ANOTHER_MATCH,
      `${known} which hexes are face up`,
    ]);
    expect(problemsWith({ ...TAKEN_BACK, cardRow: [] })).toEqual([
      ANOTHER_MATCH,
      `${known} the cards`,
    ]);
    expect(problemsWith(withTribe(TAKEN_BACK, 2, { food: 9 }))).toEqual([
      ANOTHER_MATCH,
      `${known} another tribe`,
    ]);
    expect(problemsWith({ ...TAKEN_BACK, round: 2 })).toEqual([
      ANOTHER_MATCH,
      `${known} the turn or the round`,
    ]);
  });

  it("find an Undo with no action of the turn left", () => {
    expect(findUndoProblems(undefined, MOVED, TAKEN_BACK)).toEqual([
      {
        id: "undo-puts-everything-back",
        problem: "an Undo was accepted with no action to undo",
      },
    ]);
  });

  it("find a view that offers an Undo that is refused, or hides one that is accepted", () => {
    const before = viewFor(START, 1, 0);
    const moved = viewFor(MOVED, 1, 0);
    expect(findUndoOfferProblems(START, before, 1000)).toEqual([]);
    expect(findUndoOfferProblems(MOVED, moved, 1000)).toEqual([]);
    expect(findUndoOfferProblems(START, moved, 1000)).toEqual([
      {
        id: "undo-takes-back-nothing-known",
        problem: "seat 1's view offers an Undo that is not accepted",
      },
    ]);
    expect(findUndoOfferProblems(MOVED, before, 1000)).toEqual([
      {
        id: "undo-takes-back-nothing-known",
        problem: "seat 1's view does not offer an Undo that is accepted",
      },
    ]);
    expect(findUndoOfferProblems({ ...MOVED, closedAt: 1000 }, before, 1000)).toEqual([]);
  });
});

describe("the actions of the turn the simulator remembers", () => {
  const moments = turnMomentsAfter([], MOVE, { before: START, after: MOVED });

  it("holds each action with the match before it, until it is taken back or the turn ends", () => {
    expect(moments).toEqual([{ type: "move", before: START }]);
    expect(turnMomentsAfter(moments, UNDO, { before: MOVED, after: TAKEN_BACK })).toEqual([]);
    const endTurn = { type: "end_turn", by: 1, receivedAt: 2000 } as const;
    const passed = { ...MOVED, turn: 2 as const };
    expect(turnMomentsAfter(moments, endTurn, { before: MOVED, after: passed })).toEqual([]);
  });

  it("takes an answer and a changed order for no action of their own", () => {
    const waiting: GameState = {
      ...MOVED,
      waitingChoice: { kind: "make_room", by: 1, resource: "Production" },
    };
    const answer = {
      type: "make_room",
      by: 1,
      receivedAt: 2000,
      makeRoom: "Culture",
    } as const;
    expect(turnMomentsAfter(moments, answer, { before: waiting, after: MOVED })).toBe(moments);
    const order = { type: "change_order", by: 1, receivedAt: 2000, order: [1] } as const;
    expect(turnMomentsAfter(moments, order, { before: MOVED, after: MOVED })).toBe(moments);
  });
});
