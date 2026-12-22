import { describe, expect, it } from "vitest";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";
import type { GivenTribe } from "./GivenTribe";
import { influenceCountOf } from "./influenceCountOf";
import { upkeepLevelOf } from "./upkeepLevelOf";

const DOMESTICATOR: GivenTribe = {
  units: [{ at: "2,0" }, { at: "1,0" }],
  unlocked: ["domestication"],
  resources: { Production: 1, Opportunity: 2 },
};

function stateWith(tribe: GivenTribe): GameState {
  return createStateFromGiven({
    hexes: [
      { at: "0,0", hex: 2 },
      { at: "1,0", hex: 12 },
      { at: "2,0", hex: 26 },
      { at: "6,0", hex: 23 },
    ],
    tribes: { 1: tribe, 2: { units: [{ at: "6,0" }] } },
  });
}

function tribeOf(result: ReturnType<typeof apply>): GameState["tribes"][number] | undefined {
  return result.ok ? result.value.tribes[0] : undefined;
}

describe("domestication", () => {
  it("refuses a hex of the other domestication's type", () => {
    const state = stateWith(DOMESTICATOR);
    expect(apply(state, { type: "domesticate", by: 1, receivedAt: 0, kind: "grains", unit: "2,0", at: "2,0" })).toEqual({
      ok: false,
      error: "invalid_choice",
    });
  });

  it("refuses a unit that is not a Human", () => {
    const state = stateWith({ ...DOMESTICATOR, units: [{ at: "2,0", kind: "Warrior" }, { at: "1,0" }] });
    expect(apply(state, { type: "domesticate", by: 1, receivedAt: 0, kind: "animals", unit: "2,0", at: "2,0" })).toEqual({
      ok: false,
      error: "no_such_unit",
    });
  });

  it("lets a tapped Human domesticate and leaves it as it was", () => {
    const state = stateWith({ ...DOMESTICATOR, units: [{ at: "2,0", isTapped: true }, { at: "1,0" }] });
    const tribe = tribeOf(apply(state, { type: "domesticate", by: 1, receivedAt: 0, kind: "animals", unit: "2,0", at: "2,0" }));
    expect(tribe?.domesticated).toEqual([{ kind: "animals", at: "2,0" }]);
    expect(tribe?.units[0]?.isTapped).toBe(true);
  });

  it("refuses a tribe that cannot pay the whole cost", () => {
    const state = stateWith({ ...DOMESTICATOR, resources: { Production: 1, Opportunity: 1 } });
    expect(apply(state, { type: "domesticate", by: 1, receivedAt: 0, kind: "animals", unit: "2,0", at: "2,0" })).toEqual({
      ok: false,
      error: "cannot_pay",
    });
  });

  it("keeps the Influence count until the next morning when the second domestication is done", () => {
    const state = stateWith({ ...DOMESTICATOR, domesticated: [{ kind: "animals", at: "2,0" }] });
    const tribe = tribeOf(apply(state, { type: "domesticate", by: 1, receivedAt: 0, kind: "grains", unit: "1,0", at: "1,0" }));
    expect(tribe?.influenceCount).toBe(1);
    expect(tribe?.influence).toBe(1);
    expect(tribe === undefined ? undefined : upkeepLevelOf(tribe)).toBe(-5);
  });

  it("counts both domestications in the Influence count of every morning", () => {
    const { tribes } = stateWith({ ...DOMESTICATOR, domesticated: [{ kind: "animals", at: "2,0" }, { kind: "grains", at: "1,0" }] });
    const [tribe] = tribes;
    expect(tribe === undefined ? undefined : influenceCountOf(tribe, tribes)).toBe(2);
  });
});
