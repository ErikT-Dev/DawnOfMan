import { describe, expect, it } from "vitest";
import type { HexKey } from "../shared/HexKey";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";
import type { GivenTribe } from "./GivenTribe";

function stateWith(first: GivenTribe): GameState {
  return createStateFromGiven({
    hexes: [
      { at: "0,0", hex: 2 },
      { at: "1,0", hex: 16 },
      { at: "-1,0", hex: 5 },
      { at: "6,0", hex: 23 },
    ],
    tribes: { 1: first, 2: { units: [{ at: "6,0" }] } },
  });
}

function foodAfterHunt(state: GameState, at: HexKey): number | undefined {
  const hunted = apply(state, { type: "hunt", by: 1, at });
  return hunted.ok ? hunted.value.tribes.find((tribe) => tribe.seat === 1)?.food : undefined;
}

describe("hunting", () => {
  it("refuses a hunt where the tribe has no unit", () => {
    const state = stateWith({ units: [{ at: "0,0" }, { at: "-1,0" }] });
    expect(apply(state, { type: "hunt", by: 1, at: "1,0" })).toEqual({
      ok: false,
      error: "no_such_unit",
    });
  });

  it("gives a Human connected to its Leader 1 more Food", () => {
    const state = stateWith({
      units: [{ at: "0,0" }, { kind: "Leader", at: "1,0" }],
      food: 0,
    });
    expect(foodAfterHunt(state, "0,0")).toBe(2);
  });

  it("keeps the Food within the Food limit", () => {
    const state = stateWith({ units: [{ kind: "Warrior", at: "0,0" }, { at: "-1,0" }], food: 0 });
    const limit = state.tribes.find((tribe) => tribe.seat === 1)?.foodLimit ?? 0;
    const nearlyFull = stateWith({
      units: [{ kind: "Warrior", at: "0,0" }, { at: "-1,0" }],
      food: limit - 1,
    });
    expect(foodAfterHunt(nearlyFull, "0,0")).toBe(limit);
  });

  it("lets a Human hunt while every complete card is below age 2", () => {
    const state = stateWith({ units: [{ at: "0,0" }, { at: "-1,0" }], complete: [16], food: 0 });
    expect(foodAfterHunt(state, "0,0")).toBe(1);
  });

  it("refuses a given complete card that is not in the card data", () => {
    expect(() => stateWith({ units: [{ at: "0,0" }], complete: [999] })).toThrow(
      "card 999 is not in data/cards.yaml",
    );
  });
  it("refuses a hunt on a hex that does not forage Food", () => {
    const state = stateWith({ units: [{ at: "0,0" }, { at: "-1,0" }] });
    expect(apply(state, { type: "hunt", by: 1, at: "-1,0" })).toEqual({
      ok: false,
      error: "not_a_food_hex",
    });
  });

  it("refuses a hunt without an Action to pay", () => {
    const state = stateWith({ units: [{ at: "0,0" }, { at: "-1,0" }], action: 0 });
    expect(apply(state, { type: "hunt", by: 1, at: "0,0" })).toEqual({
      ok: false,
      error: "cannot_pay",
    });
  });
});
