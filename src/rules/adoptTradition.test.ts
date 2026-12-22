import { describe, expect, it } from "vitest";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";
import { gainHealth } from "./gainHealth";
import type { GivenTribe } from "./GivenTribe";
import { upkeepLevelOf } from "./upkeepLevelOf";

const ADOPTER: GivenTribe = { units: [{ at: "0,0" }, { at: "1,0" }] };

function stateWith(tribe: GivenTribe): GameState {
  return createStateFromGiven({
    hexes: [
      { at: "0,0", hex: 2 },
      { at: "1,0", hex: 12 },
      { at: "6,0", hex: 23 },
    ],
    tribes: { 1: tribe, 2: { units: [{ at: "6,0" }] } },
  });
}

function tribeOf(result: ReturnType<typeof apply>): GameState["tribes"][number] | undefined {
  return result.ok ? result.value.tribes[0] : undefined;
}

describe("adopting a tradition", () => {
  it("refuses Choose home terrain without a hex", () => {
    const state = stateWith(ADOPTER);
    expect(apply(state, { type: "adopt_tradition", by: 1, receivedAt: 0, tradition: "Choose home terrain" })).toEqual({
      ok: false,
      error: "invalid_choice",
    });
  });

  it("refuses a hex with any other tradition", () => {
    const state = stateWith(ADOPTER);
    expect(apply(state, { type: "adopt_tradition", by: 1, receivedAt: 0, tradition: "Better storage", at: "0,0" })).toEqual({
      ok: false,
      error: "invalid_choice",
    });
  });

  it("sets the home terrain to the land of the hex a Human stands on", () => {
    const state = stateWith(ADOPTER);
    const land = state.hexes.find((hex) => hex.at === "0,0")?.land;
    const result = apply(state, { type: "adopt_tradition", by: 1, receivedAt: 0, tradition: "Choose home terrain", at: "0,0" });
    expect(tribeOf(result)?.homeTerrain).toBe(land);
  });

  it("refuses a home terrain on a hex without a Human of the tribe", () => {
    const state = stateWith(ADOPTER);
    expect(apply(state, { type: "adopt_tradition", by: 1, receivedAt: 0, tradition: "Choose home terrain", at: "6,0" })).toEqual({
      ok: false,
      error: "no_such_unit",
    });
  });

  it("refuses a tradition adopted as many times as it allows", () => {
    const state = stateWith({ ...ADOPTER, traditions: { "Choose home terrain": 1 } });
    expect(apply(state, { type: "adopt_tradition", by: 1, receivedAt: 0, tradition: "Choose home terrain", at: "0,0" })).toEqual({
      ok: false,
      error: "limit_reached",
    });
  });

  it("refuses a tradition the tribe cannot pay for", () => {
    const state = stateWith({ ...ADOPTER, influence: 0 });
    expect(apply(state, { type: "adopt_tradition", by: 1, receivedAt: 0, tradition: "Better storage" })).toEqual({
      ok: false,
      error: "cannot_pay",
    });
  });

  it("lets Health grow up to the limit raised by Healthier life", () => {
    const state = stateWith({ ...ADOPTER, traditions: { "Healthier life": 1 } });
    const tribe = state.tribes[0];
    expect(tribe === undefined ? undefined : gainHealth(tribe, 5).health).toBe(10);
  });

  it("counts every adoption in the upkeep level and Trade range once more", () => {
    const state = stateWith({ ...ADOPTER, traditions: { "Better storage": 2, "Trade range": 1 } });
    const tribe = state.tribes[0];
    expect(tribe === undefined ? undefined : upkeepLevelOf(tribe)).toBe(4);
  });

  it("gives no Food when a Warrior moves onto the home terrain", () => {
    const state = stateWith({
      units: [{ at: "1,0", kind: "Warrior" }, { at: "6,1" }],
      homeTerrain: "Forest",
      unlocked: ["Warrior"],
    });
    expect(tribeOf(apply(state, { type: "move", by: 1, receivedAt: 0, from: "1,0", to: "0,0" }))?.food).toBe(3);
  });
});
