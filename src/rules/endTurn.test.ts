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
  { at: "1,0", hex: 12 },
  { at: "0,1", hex: 5 },
  { at: "5,0", hex: 23 },
] as const;

const FOUR_UNITS = [
  { at: "0,0", kind: "Human" },
  { at: "-1,0", kind: "Human" },
  { at: "1,0", kind: "Warrior" },
  { at: "0,1", kind: "Leader" },
] as const;

function accepted(state: GameState, action: GameAction): GameState {
  const result = apply(state, action);
  if (!result.ok) {
    throw new Error(`${action.type} was rejected with ${result.error}`);
  }
  return result.value;
}

function endedTurnOf(tribe: GivenTribe): GameState {
  const state = createStateFromGiven({
    hexes: MAP,
    tribes: { 1: tribe, 2: { units: [{ at: "5,0" }] } },
  });
  return accepted(state, { type: "end_turn", by: 1, receivedAt: 0 });
}

describe("the end of the turn", () => {
  it("pays 5 Food, 1 Culture and 1 Opportunity at upkeep level 16", () => {
    const ended = endedTurnOf({
      units: FOUR_UNITS,
      strength: 40,
      food: 6,
      health: 8,
      resources: { Culture: 1, Opportunity: 1, Skill: 1 },
    });
    expect(ended.tribes[0]).toMatchObject({
      food: 0,
      health: 1,
      resources: { Culture: 0, Opportunity: 0, Skill: 1 },
    });
  });

  it("costs 1 Health for an Opportunity of the upkeep that cannot be paid", () => {
    const ended = endedTurnOf({
      units: FOUR_UNITS,
      strength: 24,
      food: 20,
      health: 8,
      resources: { Culture: 1 },
    });
    expect(ended.tribes[0]).toMatchObject({ food: 8, health: 7 });
  });

  it("stops Health at 0 in upkeep and waits with Health 6 for the unit to lose", () => {
    const ended = endedTurnOf({ units: FOUR_UNITS, food: 0, health: 3 });
    expect([ended.turn, ended.waitingChoice, ended.tribes[0]?.health]).toEqual([
      1,
      { kind: "lose_unit", by: 1 },
      6,
    ]);
  });

  it("makes the rest of the upkeep payments against Health 6 once Health reaches 0", () => {
    const ended = endedTurnOf({ units: [{ at: "0,0" }], strength: 40, food: 0, health: 2 });
    expect([ended.turn, ended.waitingChoice, ended.tribes[0]?.health]).toEqual([2, null, 2]);
  });

  it("waits for the unit to lose and then makes the rest of the upkeep payments", () => {
    const ended = endedTurnOf({ units: FOUR_UNITS, strength: 24, food: 20, health: 1 });
    expect([ended.waitingChoice, ended.tribes[0]?.health, ended.tribes[0]?.food]).toEqual([
      { kind: "lose_unit", by: 1 },
      6,
      17,
    ]);
    const next = accepted(ended, { type: "lose_unit", by: 1, receivedAt: 0, at: "0,1" });
    expect([next.turn, next.tribes[0]?.health, next.tribes[0]?.food]).toEqual([2, 5, 10]);
  });

  it("does not feed a unit lost in upkeep and asks again when feeding takes Health to 0", () => {
    const ended = endedTurnOf({ units: FOUR_UNITS, food: 0, health: 3 });
    const fedAfterLoss = accepted(ended, { type: "lose_unit", by: 1, receivedAt: 0, at: "0,1" });
    expect([fedAfterLoss.waitingChoice, fedAfterLoss.tribes[0]?.health]).toEqual([
      { kind: "lose_unit", by: 1 },
      6,
    ]);
    const next = accepted(fedAfterLoss, { type: "lose_unit", by: 1, receivedAt: 0, at: "1,0" });
    expect([next.turn, next.waitingChoice, next.tribes[0]?.units.length]).toEqual([2, null, 2]);
  });

  it("notes the Influence left once the unit to lose is chosen", () => {
    const ended = endedTurnOf({ units: FOUR_UNITS, food: 4, health: 3, influence: 2 });
    const next = accepted(ended, { type: "lose_unit", by: 1, receivedAt: 0, at: "0,0" });
    expect([next.turn, next.tribes[0]?.unspentInfluence, next.tribes[0]?.health]).toEqual([
      2, 2, 6,
    ]);
  });

  it("rejects a unit to lose where none of the player's units stands", () => {
    const ended = endedTurnOf({ units: FOUR_UNITS, food: 0, health: 3 });
    expect(apply(ended, { type: "lose_unit", by: 1, receivedAt: 0, at: "5,0" })).toEqual({
      ok: false,
      error: "no_such_unit",
    });
  });

  it("rejects any other action while the unit to lose waits", () => {
    const ended = endedTurnOf({ units: FOUR_UNITS, food: 0, health: 3 });
    const actions: ReadonlyArray<GameAction> = [
      { type: "end_turn", by: 1, receivedAt: 0 },
      { type: "make_room", by: 1, receivedAt: 0 },
    ];
    expect(actions.map((action) => apply(ended, action))).toEqual([
      { ok: false, error: "invalid_choice" },
      { ok: false, error: "invalid_choice" },
    ]);
  });

  it("rejects choosing a unit to lose when no choice waits", () => {
    const state = createStateFromGiven({ hexes: MAP, tribes: { 1: { units: FOUR_UNITS } } });
    expect(apply(state, { type: "lose_unit", by: 1, receivedAt: 0, at: "0,0" })).toEqual({
      ok: false,
      error: "invalid_choice",
    });
  });

  it("shows the Influence left at the end of the turn to every player", () => {
    const ended = endedTurnOf({ units: FOUR_UNITS, food: 20, influence: 2 });
    expect(viewFor(ended, 2, 1).tribes[0]?.unspentInfluence).toBe(2);
  });

  it("keeps the Influence left until the player's next morning", () => {
    const ended = endedTurnOf({ units: FOUR_UNITS, food: 20, influence: 2 });
    const nextMorning = accepted(ended, { type: "end_turn", by: 2, receivedAt: 0 });
    expect([nextMorning.turn, nextMorning.tribes[0]?.unspentInfluence]).toEqual([1, 0]);
  });
});
