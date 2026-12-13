import { describe, expect, it } from "vitest";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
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

function endedTurnOf(tribe: GivenTribe): GameState {
  const state = createStateFromGiven({
    hexes: MAP,
    tribes: { 1: tribe, 2: { units: [{ at: "5,0" }] } },
  });
  const result = apply(state, { type: "end_turn", by: 1 });
  if (!result.ok) {
    throw new Error(`end_turn was rejected with ${result.error}`);
  }
  return result.value;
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

  it("stops Health at 0 when the Food short is more than the Health left", () => {
    const ended = endedTurnOf({ units: FOUR_UNITS, food: 0, health: 3 });
    expect(ended.tribes[0]?.health).toBe(0);
  });

  it("shows the Influence left at the end of the turn to every player", () => {
    const ended = endedTurnOf({ units: FOUR_UNITS, food: 20, influence: 2 });
    expect(viewFor(ended, 2, 1).tribes[0]?.unspentInfluence).toBe(2);
  });
});
