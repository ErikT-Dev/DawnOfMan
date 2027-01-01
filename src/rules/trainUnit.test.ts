import { describe, expect, it } from "vitest";
import type { HexKey } from "../shared/HexKey";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";
import type { GivenTribe } from "./GivenTribe";

const MAP = [
  { at: "0,0", hex: 2 },
  { at: "1,0", hex: 12 },
  { at: "-1,0", hex: 16 },
  { at: "0,1", hex: 5 },
  { at: "1,-1", hex: 19 },
  { at: "4,0", hex: 23 },
] as const;

const TRAINING_PAID = { Production: 1, Birth: 1, Morale: 3 } as const;

function stateWith(first: GivenTribe): GameState {
  return createStateFromGiven({ hexes: MAP, tribes: { 1: first, 2: { units: [{ at: "4,0" }] } } });
}

function train(state: GameState, at: HexKey): ReturnType<typeof apply> {
  return apply(state, { type: "train", by: 1, receivedAt: 0, at });
}

describe("training a unit", () => {
  it("refuses to train a Leader, which has no stronger kind", () => {
    const state = stateWith({
      units: [{ at: "0,0" }, { at: "1,0" }, { at: "-1,0", kind: "Warrior" }, { at: "0,1", kind: "Leader" }],
      unlocked: ["Warrior", "Leader"],
      resources: TRAINING_PAID,
    });
    expect(train(state, "0,1")).toEqual({ ok: false, error: "no_such_unit" });
  });

  it("refuses to train a Warrior into a Leader while Leaders are locked", () => {
    const state = stateWith({
      units: [{ at: "0,0" }, { at: "1,0" }, { at: "-1,0", kind: "Warrior" }, { at: "0,1", kind: "Warrior" }],
      unlocked: ["Warrior"],
      resources: TRAINING_PAID,
    });
    expect(train(state, "0,1")).toEqual({ ok: false, error: "not_unlocked" });
  });

  it("refuses a training the tribe cannot pay in full", () => {
    const state = stateWith({
      units: [{ at: "0,0" }, { at: "1,0" }, { at: "-1,0" }],
      unlocked: ["Warrior"],
      resources: { Production: 1, Birth: 1, Morale: 2 },
    });
    expect(train(state, "-1,0")).toEqual({ ok: false, error: "cannot_pay" });
  });

  it("refuses a third Warrior", () => {
    const state = stateWith({
      units: [{ at: "0,0" }, { at: "1,0" }, { at: "1,-1" }, { at: "-1,0", kind: "Warrior" }, { at: "0,1", kind: "Warrior" }],
      unlocked: ["Warrior"],
      resources: TRAINING_PAID,
    });
    expect(train(state, "0,0")).toEqual({ ok: false, error: "unit_limit" });
  });

  it("lets a tribe left with more Warriors than Human by a loss train a Warrior into a Leader", () => {
    const state = stateWith({
      units: [{ at: "0,0" }, { at: "-1,0", kind: "Warrior" }, { at: "0,1", kind: "Warrior" }],
      unlocked: ["Warrior", "Leader"],
      resources: TRAINING_PAID,
    });
    const result = train(state, "0,1");
    expect(result.ok && result.value.tribes[0]?.units.map((unit) => unit.kind)).toEqual(["Human", "Warrior", "Leader"]);
  });

  it("keeps the moves the unit has used", () => {
    const state = stateWith({
      units: [{ at: "0,0" }, { at: "1,0" }, { at: "-1,0", movesUsed: 1 }],
      unlocked: ["Warrior"],
      resources: TRAINING_PAID,
    });
    const result = train(state, "-1,0");
    expect(result.ok && result.value.tribes[0]?.units[2]).toEqual({
      id: 3,
      kind: "Warrior",
      at: "-1,0",
      movesUsed: 1,
      isTapped: false,
      isNew: false,
    });
  });
});
