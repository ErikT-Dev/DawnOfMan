import { describe, expect, it } from "vitest";
import type { HeldCard } from "../shared/HeldCard";
import type { HexKey } from "../shared/HexKey";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";
import type { GivenTribe } from "./GivenTribe";

function held(card: number, discovered: ReadonlyArray<string>): HeldCard {
  return { card, discovered, mastered: [], chosen: {} };
}

function stateWith(first: GivenTribe): GameState {
  return createStateFromGiven({
    hexes: [
      { at: "0,0", hex: 2 },
      { at: "1,0", hex: 16 },
      { at: "2,0", hex: 12 },
      { at: "-1,0", hex: 4 },
      { at: "-2,0", hex: 7 },
      { at: "0,1", hex: 15 },
      { at: "-1,1", hex: 17 },
      { at: "0,2", hex: 21 },
      { at: "6,0", hex: 23 },
    ],
    tribes: { 1: first, 2: { units: [{ at: "6,0" }] } },
  });
}

function moveAll(
  state: GameState,
  moves: ReadonlyArray<readonly [HexKey, HexKey]>,
): ReturnType<typeof apply> {
  return moves.reduce<ReturnType<typeof apply>>(
    (result, [from, to]) => (result.ok ? apply(result.value, { type: "move", by: 1, receivedAt: 0, from, to }) : result),
    { ok: true, value: state },
  );
}

function actionAfter(state: GameState, moves: ReadonlyArray<readonly [HexKey, HexKey]>): unknown {
  const moved = moveAll(state, moves);
  return moved.ok ? moved.value.tribes.find((tribe) => tribe.seat === 1)?.action : moved.error;
}

describe("moving with techs", () => {
  it("refuses a second move of a Human without a second move tech", () => {
    const state = stateWith({ units: [{ at: "0,0" }, { at: "-1,0" }], action: 5 });
    expect(actionAfter(state, [["0,0", "1,0"], ["1,0", "2,0"]])).toBe("no_move_left");
  });

  it("takes the cheaper second move tech first", () => {
    const state = stateWith({
      units: [{ at: "0,0" }, { at: "-1,0" }],
      action: 5,
      cards: [held(61, ["Footwear"]), held(135, ["Horseback Riding"])],
    });
    expect(actionAfter(state, [["0,0", "1,0"], ["1,0", "2,0"]])).toBe(3);
  });

  it("lets a Warrior move a second time with a Warrior second move tech", () => {
    const state = stateWith({
      units: [{ at: "0,0", kind: "Warrior" }, { at: "-1,0" }],
      action: 5,
      cards: [held(130, ["Warfare"])],
    });
    expect(actionAfter(state, [["0,0", "1,0"], ["1,0", "2,0"]])).toBe(2);
  });

  it("does not let a Human use a Warrior second move tech", () => {
    const state = stateWith({
      units: [{ at: "0,0" }, { at: "-1,0" }],
      action: 5,
      cards: [held(130, ["Warfare"])],
    });
    expect(actionAfter(state, [["0,0", "1,0"], ["1,0", "2,0"]])).toBe("no_move_left");
  });

  it("refuses a second move the tribe cannot pay for", () => {
    const state = stateWith({
      units: [{ at: "0,0" }, { at: "-1,0" }],
      action: 2,
      cards: [held(61, ["Footwear"])],
    });
    expect(actionAfter(state, [["0,0", "1,0"], ["1,0", "2,0"]])).toBe("cannot_pay");
  });

  it("uses the free move on the first move of the turn only", () => {
    const state = stateWith({
      units: [{ at: "0,0" }, { at: "-1,0" }],
      action: 2,
      cards: [held(94, ["Horse"])],
    });
    expect(actionAfter(state, [["0,0", "1,0"], ["-1,0", "-2,0"]])).toBe(1);
  });

  it("makes a second move free while the free move is left", () => {
    const state = stateWith({
      units: [{ at: "0,0" }, { at: "-1,0" }],
      action: 2,
      cards: [held(61, ["Footwear"]), held(94, ["Horse"])],
    });
    expect(actionAfter(state, [["0,0", "1,0"], ["1,0", "2,0"]])).toBe(0);
  });

  it("keeps the free move for later when the Leader's second move is free", () => {
    const state = stateWith({
      units: [{ at: "0,0", kind: "Leader" }, { at: "-1,0" }],
      action: 1,
      cards: [held(58, ["Chief"]), held(94, ["Horse"]), held(111, ["Seasonal Life"])],
    });
    expect(actionAfter(state, [["0,0", "1,0"], ["1,0", "2,0"], ["-1,0", "-2,0"]])).toBe(1);
  });

  it("refuses a third move of a Leader", () => {
    const state = stateWith({
      units: [{ at: "0,0", kind: "Leader" }, { at: "-1,0" }],
      action: 5,
      cards: [held(58, ["Chief"])],
    });
    expect(actionAfter(state, [["0,0", "1,0"], ["1,0", "2,0"], ["2,0", "1,0"]])).toBe(
      "no_move_left",
    );
  });

  it("forgets the free moves used when the turn passes", () => {
    const state = stateWith({ units: [{ at: "0,0" }, { at: "-1,0" }], cards: [held(94, ["Horse"])] });
    const moved = moveAll(state, [["0,0", "1,0"]]);
    const ended = moved.ok ? apply(moved.value, { type: "end_turn", by: 1, receivedAt: 0 }) : moved;
    const tribe = ended.ok ? ended.value.tribes.find((candidate) => candidate.seat === 1) : undefined;
    expect(tribe?.freeMovesUsed).toBe(0);
  });

  it("refuses a move between two Waterbody hexes without a boat tech", () => {
    const state = stateWith({ units: [{ at: "0,1" }, { at: "-1,0" }] });
    expect(actionAfter(state, [["0,1", "-1,1"]])).toBe("cannot_enter");
  });

  it("lets a unit with a boat tech move between two Waterbody hexes", () => {
    const state = stateWith({ units: [{ at: "0,1" }, { at: "-1,0" }], cards: [held(64, ["Logboat"])] });
    expect(actionAfter(state, [["0,1", "-1,1"]])).toBe(1);
  });

  it("refuses a move from Waterbody to Mountain with a boat tech", () => {
    const state = stateWith({ units: [{ at: "0,1" }, { at: "-1,0" }], cards: [held(64, ["Logboat"])] });
    expect(actionAfter(state, [["0,1", "0,2"]])).toBe("cannot_enter");
  });
});
