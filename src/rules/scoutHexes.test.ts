import { describe, expect, it } from "vitest";
import type { HexKey } from "../shared/HexKey";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";
import { MOVES_PER_TURN } from "./MOVES_PER_TURN";

const STATE: GameState = createStateFromGiven({
  hexes: [
    { at: "0,0", hex: 2 },
    { at: "-1,0", hex: 16 },
    { at: "1,0", hex: 81, faceDown: true },
    { at: "2,0", hex: 12, faceDown: true },
    { at: "0,1", hex: 5, faceDown: true },
    { at: "3,0", hex: 23 },
  ],
  tribes: {
    1: { units: [{ at: "0,0" }, { at: "-1,0" }] },
    2: { units: [{ at: "3,0" }] },
  },
});

function scout(unit: HexKey, reveal: ReadonlyArray<HexKey>, moveTo?: HexKey): ReturnType<typeof apply> {
  return apply(STATE, {
    type: "scout",
    by: 1, receivedAt: 0,
    unit,
    reveal,
    ...(moveTo === undefined ? {} : { moveTo }),
  });
}

describe("scouting", () => {
  it("rejects a scout by a unit the player does not have", () => {
    expect(scout("3,0", ["2,0"])).toEqual({ ok: false, error: "no_such_unit" });
  });

  it("rejects a scout by a tapped unit", () => {
    const tapped = createStateFromGiven({
      hexes: [
        { at: "0,0", hex: 2 },
        { at: "1,0", hex: 12, faceDown: true },
      ],
      tribes: { 1: { units: [{ at: "0,0", isTapped: true }] } },
    });
    expect(apply(tapped, { type: "scout", by: 1, receivedAt: 0, unit: "0,0", reveal: ["1,0"] })).toEqual({
      ok: false,
      error: "unit_tapped",
    });
  });

  it("rejects a first hex that is not next to the unit", () => {
    expect(scout("0,0", ["2,0"])).toEqual({ ok: false, error: "not_neighbouring" });
  });

  it("rejects a place off the island as a first hex", () => {
    expect(scout("0,0", ["0,-1"])).toEqual({ ok: false, error: "not_face_down" });
  });

  it("rejects more hexes than scouting turns up", () => {
    expect(scout("0,0", ["1,0", "2,0", "0,1"])).toEqual({ ok: false, error: "invalid_choice" });
  });

  it("rejects a scout that turns up no hex", () => {
    expect(scout("0,0", [])).toEqual({ ok: false, error: "invalid_choice" });
  });

  it("rejects turning up one hex while a face-down hex lies next to it", () => {
    expect(scout("0,0", ["1,0"])).toEqual({ ok: false, error: "invalid_choice" });
  });

  it("turns up only one hex when no face-down hex lies next to it", () => {
    const lonely: GameState = {
      ...STATE,
      hexes: STATE.hexes.map((hex) => (hex.at === "1,0" ? { ...hex, isFaceUp: true } : hex)),
    };
    const result = apply(lonely, { type: "scout", by: 1, receivedAt: 0, unit: "0,0", reveal: ["0,1"] });
    const faceDown = result.ok ? result.value.hexes.filter((hex) => !hex.isFaceUp).map((hex) => hex.at) : [];
    expect(faceDown).toEqual(["2,0"]);
  });

  it("rejects a move onto a turned-up hex that is not next to the unit", () => {
    expect(scout("0,0", ["1,0", "2,0"], "2,0")).toEqual({ ok: false, error: "not_neighbouring" });
  });

  it("rejects a scout by a unit that has used all its moves this turn", () => {
    const moved: GameState = {
      ...STATE,
      tribes: STATE.tribes.map((tribe) => ({
        ...tribe,
        units: tribe.units.map((unit) => ({ ...unit, movesUsed: MOVES_PER_TURN[unit.kind] })),
      })),
    };
    const result = apply(moved, { type: "scout", by: 1, receivedAt: 0, unit: "0,0", reveal: ["1,0", "2,0"] });
    expect(result).toEqual({ ok: false, error: "no_move_left" });
  });

  it("rejects a move onto a hex the scout did not turn up", () => {
    expect(scout("0,0", ["1,0", "2,0"], "-1,0")).toEqual({ ok: false, error: "invalid_choice" });
  });

  it("rejects a move onto a turned-up hex the unit cannot enter", () => {
    expect(scout("0,0", ["1,0", "2,0"], "1,0")).toEqual({ ok: false, error: "cannot_enter" });
  });

  it("rejects a scout by a player whose tribe has no Influence left", () => {
    const tired: GameState = {
      ...STATE,
      tribes: STATE.tribes.map((tribe) => ({ ...tribe, influence: 0 })),
    };
    const result = apply(tired, { type: "scout", by: 1, receivedAt: 0, unit: "0,0", reveal: ["1,0", "2,0"] });
    expect(result).toEqual({ ok: false, error: "cannot_pay" });
  });

  it("turns up the chosen hexes and leaves the other face-down hexes face down", () => {
    const result = scout("0,0", ["1,0", "2,0"]);
    const faceUp = result.ok ? result.value.hexes.filter((hex) => hex.isFaceUp).map((hex) => hex.at) : [];
    expect(faceUp).toEqual(["0,0", "-1,0", "1,0", "2,0", "3,0"]);
  });
});

describe("scouting with techs", () => {
  function techState(card: number, tech: string): GameState {
    return createStateFromGiven({
      hexes: [
        { at: "0,0", hex: 2 },
        { at: "-1,0", hex: 16 },
        { at: "1,0", hex: 81, faceDown: true },
        { at: "2,0", hex: 12, faceDown: true },
        { at: "0,1", hex: 5, faceDown: true },
        { at: "3,0", hex: 23 },
      ],
      tribes: {
        1: {
          units: [{ at: "0,0" }, { at: "-1,0" }],
          cards: [{ card, discovered: [tech], mastered: [], chosen: {} }],
        },
        2: { units: [{ at: "3,0" }] },
      },
    });
  }

  function scoutWith(state: GameState, reveal: ReadonlyArray<HexKey>): ReturnType<typeof apply> {
    return apply(state, { type: "scout", by: 1, receivedAt: 0, unit: "0,0", reveal });
  }

  it("rejects the same hex turned up twice", () => {
    expect(scout("0,0", ["1,0", "1,0"])).toEqual({ ok: false, error: "invalid_choice" });
  });

  it("turns up one more hex next to those already turned up with Scouting 1 hex more", () => {
    const result = scoutWith(techState(6, "Scouting"), ["1,0", "2,0", "0,1"]);
    expect(result.ok).toBe(true);
  });

  it("rejects an extra hex that is not next to the hexes turned up", () => {
    expect(scoutWith(techState(6, "Scouting"), ["1,0", "2,0", "-1,0"])).toEqual({
      ok: false,
      error: "invalid_choice",
    });
  });

  it("rejects an extra hex that is already face up", () => {
    expect(scoutWith(techState(6, "Scouting"), ["1,0", "2,0", "3,0"])).toEqual({
      ok: false,
      error: "not_face_down",
    });
  });

  it("rejects turning up fewer hexes than the techs allow while one more lies next to them", () => {
    expect(scoutWith(techState(6, "Scouting"), ["1,0", "2,0"])).toEqual({
      ok: false,
      error: "invalid_choice",
    });
  });

  it("gives the Scouting bonus with every scout", () => {
    const result = scoutWith(techState(3, "Migration"), ["1,0", "2,0"]);
    const food = result.ok ? result.value.tribes.find((tribe) => tribe.seat === 1)?.food : undefined;
    expect(food).toBe(3);
  });
});
