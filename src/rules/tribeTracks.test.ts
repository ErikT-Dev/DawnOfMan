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

function tribeAfterSpendingBox(box: 3 | 5 | 10): GameState["tribes"][number] | undefined {
  const state = stateWith({ experience: 10, resources: {}, strength: 1, victoryPoints: 0 });
  return applied(state, { type: "spend_experience", box, by: 1, receivedAt: 0 }).tribes[0];
}

describe("the actions on the tribe's tracks", () => {
  it("gives up nothing when the gain fits in the pool and a resource is named", () => {
    const state = stateWith({ resources: { Skill: 2 }, experience: 1 });
    const spent = applied(state, { type: "spend_experience", box: 1, makeRoom: "Skill", by: 1, receivedAt: 0 });
    expect(spent.tribes[0]?.resources).toMatchObject({ Skill: 2, Morale: 1 });
  });

  it("rejects clearing the marks without 6 experience and leaves the state unchanged", () => {
    const state = stateWith({ experience: 5, markedBoxes: [1] });
    const before = structuredClone(state);
    expect(apply(state, { type: "clear_marks", by: 1, receivedAt: 0 })).toEqual({
      ok: false,
      error: "cannot_pay",
    });
    expect(state).toEqual(before);
  });

  it("turns 5 craft from scouting into 1 experience", () => {
    const state = stateWith({ craft: 4, experience: 2 });
    const scouted = applied(state, { type: "start_scouting", unit: "0,0", at: "-1,1", by: 1, receivedAt: 0 });
    expect(scouted.tribes[0]).toMatchObject({ craft: 0, experience: 3 });
  });

  it("rejects spending more experience than the tribe holds", () => {
    const state = stateWith({ experience: 2 });
    expect(apply(state, { type: "spend_experience", box: 3, by: 1, receivedAt: 0 })).toEqual({
      ok: false,
      error: "cannot_pay",
    });
  });

  it("gains Production, Strength and a victory point from boxes 3, 5 and 10", () => {
    expect([
      tribeAfterSpendingBox(3)?.resources.Production,
      tribeAfterSpendingBox(5)?.strength,
      tribeAfterSpendingBox(10)?.victoryPoints,
      tribeAfterSpendingBox(10)?.experience,
    ]).toEqual([1, 2, 1, 0]);
  });

  it("rejects a seat acting out of its turn on its tracks", () => {
    const state = stateWith({ experience: 10 });
    expect(apply(state, { type: "spend_experience", box: 10, by: 2, receivedAt: 0 })).toEqual({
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

  it("counts a city, uses of box 10 and a discovery among the parts, for every player", () => {
    const state = stateWith({
      settlements: [{ level: "city", at: "0,0" }],
      complete: [121],
      markedBoxes: [10],
    });
    const upkeep = viewFor(state, 2, 0).tribes[0]?.upkeep;
    expect(upkeep?.parts).toEqual([
      { part: "units beyond the first 2", has: 0, adds: 0 },
      { part: "Warrior", has: 0, adds: 0 },
      { part: "Leader", has: 0, adds: 0 },
      { part: "first settlement", has: 1, adds: 3 },
      { part: "further settlements", has: 0, adds: 0 },
      { part: "village", has: 0, adds: 0 },
      { part: "city", has: 1, adds: 5 },
      { part: "Strength", has: 0, adds: 0 },
      { part: "traditions", has: 0, adds: 0 },
      { part: "the tradition Trade range", has: 0, adds: 0 },
      { part: "ages", has: 6, adds: -6 },
      { part: "domestications", has: 0, adds: 0 },
      { part: "spirit guidances", has: 0, adds: 0 },
      { part: "the experience box 10", has: 1, adds: -1 },
      { part: "discoveries", has: 1, adds: -1 },
    ]);
    expect(upkeep).toMatchObject({
      partsAddUpTo: 0,
      foodForUnits: 4,
      total: { Food: 4, Culture: 0, Opportunity: 0 },
    });
  });
});
