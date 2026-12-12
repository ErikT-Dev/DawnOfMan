import { describe, expect, it } from "vitest";
import type { HexKey } from "../shared/HexKey";
import type { Seat } from "../shared/Seat";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";
import type { GivenTribe } from "./GivenTribe";

const MAP = [
  { at: "0,0", hex: 2 },
  { at: "1,0", hex: 12 },
  { at: "2,0", hex: 7 },
  { at: "-1,0", hex: 16 },
  { at: "0,1", hex: 5 },
  { at: "1,-1", hex: 79 },
  { at: "0,-1", hex: 81 },
  { at: "-1,1", hex: 15, faceDown: true },
  { at: "3,0", hex: 4 },
  { at: "4,0", hex: 23 },
] as const;

const TWO_HUMANS_EACH = {
  1: { units: [{ at: "0,0" }, { at: "-1,0" }] },
  2: { units: [{ at: "3,0" }, { at: "4,0" }] },
} as const;

function stateWith(tribes: Readonly<Partial<Record<Seat, GivenTribe>>> = TWO_HUMANS_EACH): GameState {
  return createStateFromGiven({ hexes: MAP, tribes });
}

function move(state: GameState, from: HexKey, to: HexKey, by: Seat = state.turn): ReturnType<typeof apply> {
  return apply(state, { type: "move", by, from, to });
}

function moved(state: GameState, from: HexKey, to: HexKey): GameState {
  const result = move(state, from, to);
  if (!result.ok) {
    throw new Error(`the move from ${from} to ${to} was rejected with ${result.error}`);
  }
  return result.value;
}

function endedTurn(state: GameState): GameState {
  const result = apply(state, { type: "end_turn", by: state.turn });
  if (!result.ok) {
    throw new Error(`ending the turn was rejected with ${result.error}`);
  }
  return result.value;
}

describe("apply a move", () => {
  it("moves a unit to a neighbouring hex for 1 Action and uses its move", () => {
    const tribe = moved(stateWith(), "0,0", "1,0").tribes[0];
    expect(tribe?.action).toBe(1);
    expect(tribe?.units[0]).toEqual({ kind: "Human", at: "1,0", movesUsed: 1, isTapped: false });
  });

  it("leaves the state it was given unchanged", () => {
    const state = stateWith();
    const before = structuredClone(state);
    moved(state, "0,0", "1,0");
    expect(state).toEqual(before);
  });

  it.each([
    { target: "a hex with no unit of the player", from: "2,0", to: "1,0", reason: "no_such_unit" },
    { target: "a unit of another player", from: "3,0", to: "2,0", reason: "no_such_unit" },
    { target: "a hex that is not a neighbour", from: "0,0", to: "2,0", reason: "not_neighbouring" },
    { target: "a face-down hex", from: "0,0", to: "-1,1", reason: "hex_face_down" },
    { target: "Mountain Belt", from: "0,0", to: "1,-1", reason: "cannot_enter" },
    { target: "Sea", from: "0,0", to: "0,-1", reason: "cannot_enter" },
    { target: "the open sea off the island", from: "-1,0", to: "-2,0", reason: "cannot_enter" },
    { target: "a hex with a unit on it", from: "0,0", to: "-1,0", reason: "hex_occupied" },
  ] as const)("rejects a move from or onto $target", ({ from, to, reason }) => {
    expect(move(stateWith(), from, to)).toEqual({ ok: false, error: reason });
  });

  it("rejects a second move of a Human in the same turn", () => {
    expect(move(moved(stateWith(), "0,0", "1,0"), "1,0", "2,0")).toEqual({
      ok: false,
      error: "no_move_left",
    });
  });

  it("lets a Leader move twice in a turn, paying for each move", () => {
    const state = stateWith({ 1: { units: [{ kind: "Leader", at: "0,0" }, { at: "-1,0" }] } });
    const tribe = moved(moved(state, "0,0", "1,0"), "1,0", "2,0").tribes[0];
    expect(tribe?.action).toBe(0);
    expect(tribe?.units[0]).toEqual({ kind: "Leader", at: "2,0", movesUsed: 2, isTapped: false });
  });

  it("rejects a move the tribe cannot pay for", () => {
    const state = stateWith({ 1: { units: [{ at: "0,0" }], action: 0 } });
    expect(move(state, "0,0", "1,0")).toEqual({ ok: false, error: "cannot_pay" });
  });

  it("rejects a move by a player whose turn it is not", () => {
    expect(move(stateWith(), "3,0", "2,0", 2)).toEqual({ ok: false, error: "not_your_turn" });
  });
});

describe("apply an end of turn", () => {
  it("gives the turn to the next player and refills their Action and moves", () => {
    const state = createStateFromGiven({
      hexes: MAP,
      tribes: { 1: TWO_HUMANS_EACH[1], 2: { units: [{ at: "3,0", movesUsed: 1 }], action: 0 } },
    });
    const next = endedTurn(state);
    expect(next.turn).toBe(2);
    expect(next.round).toBe(1);
    expect(next.tribes[1]).toMatchObject({
      seat: 2,
      actionCount: 1,
      action: 1,
      units: [{ kind: "Human", at: "3,0", movesUsed: 0, isTapped: false }],
    });
  });

  it("starts the next round with the first player after the last player's turn", () => {
    const state = createStateFromGiven({ players: 3, turn: 3, hexes: MAP });
    const next = endedTurn(state);
    expect([next.round, next.turn]).toEqual([2, 1]);
  });

  it("rejects ending the turn of another player", () => {
    expect(apply(stateWith(), { type: "end_turn", by: 2 })).toEqual({
      ok: false,
      error: "not_your_turn",
    });
  });
});
