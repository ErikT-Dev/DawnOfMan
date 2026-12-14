import { describe, expect, it } from "vitest";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameAction } from "./GameAction";
import type { GameState } from "./GameState";
import type { GivenTribe } from "./GivenTribe";
import { viewFor } from "./viewFor";

const MAP = [
  { at: "0,0", hex: 2 },
  { at: "-1,0", hex: 16 },
  { at: "-1,1", hex: 15, faceDown: true },
  { at: "5,0", hex: 23 },
] as const;

function stateWith(tribe: GivenTribe): GameState {
  return createStateFromGiven({
    hexes: MAP,
    tribes: {
      1: { units: [{ at: "0,0" }, { at: "-1,0" }], ...tribe },
      2: { units: [{ at: "5,0" }] },
    },
  });
}

function applied(state: GameState, action: GameAction): GameState {
  const result = apply(state, action);
  if (!result.ok) {
    throw new Error(`${action.type} was rejected with ${result.error}`);
  }
  return result.value;
}

describe("the actions on the tribe's tracks", () => {
  it("gives up nothing when the gain fits in the pool and a resource is named", () => {
    const state = stateWith({ resources: { Skill: 2 }, experience: 1 });
    const spent = applied(state, { type: "spend_experience", box: 1, makeRoom: "Skill", by: 1 });
    expect(spent.tribes[0]?.resources).toMatchObject({ Skill: 2, Morale: 1 });
  });

  it("rejects clearing the marks without 6 experience and leaves the state unchanged", () => {
    const state = stateWith({ experience: 5, markedBoxes: [1] });
    const before = structuredClone(state);
    expect(apply(state, { type: "clear_marks", by: 1 })).toEqual({
      ok: false,
      error: "cannot_pay",
    });
    expect(state).toEqual(before);
  });

  it("turns 5 craft from scouting into 1 experience", () => {
    const state = stateWith({ craft: 4, experience: 2 });
    const scouted = applied(state, { type: "scout", unit: "0,0", reveal: ["-1,1"], by: 1 });
    expect(scouted.tribes[0]).toMatchObject({ craft: 0, experience: 3 });
  });

  it("rejects a seat acting out of its turn on its tracks", () => {
    const state = stateWith({ experience: 10 });
    expect(apply(state, { type: "spend_experience", box: 10, by: 2 })).toEqual({
      ok: false,
      error: "not_your_turn",
    });
  });
});

function upkeepCostAtStrength(strength: number): unknown {
  const state = stateWith({});
  const tribes = state.tribes.map((tribe) => ({ ...tribe, strength }));
  return viewFor({ ...state, tribes }, 1, 0).tribes[0]?.upkeepCost;
}

describe("the upkeep level in the view", () => {
  it("counts a given marked box 10 as one use", () => {
    const state = stateWith({ markedBoxes: [10] });
    expect(viewFor(state, 1, 0).tribes[0]?.upkeepLevel).toBe(-1);
  });

  it("is never below -5", () => {
    const state = stateWith({});
    const tribes = state.tribes.map((tribe) => ({ ...tribe, boxTenUses: 7 }));
    expect(viewFor({ ...state, tribes }, 1, 0).tribes[0]?.upkeepLevel).toBe(-5);
  });

  it("shows the cost of every threshold the level reaches", () => {
    expect(upkeepCostAtStrength(4)).toEqual({ Food: 0, Culture: 0, Opportunity: 0 });
    expect(upkeepCostAtStrength(40)).toEqual({ Food: 3, Culture: 1, Opportunity: 0 });
    expect(upkeepCostAtStrength(64)).toEqual({ Food: 5, Culture: 1, Opportunity: 1 });
  });
});
