import { describe, expect, it } from "vitest";
import type { Seat } from "../shared/Seat";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";
import type { GivenHex } from "./GivenHex";
import type { GivenTribe } from "./GivenTribe";
import type { Tribe } from "./Tribe";

const ATTACK_RESOURCES = { Opportunity: 1, Skill: 1, Morale: 1 };

const MAP: ReadonlyArray<GivenHex> = [
  { at: "-1,0", hex: 16 },
  { at: "0,0", hex: 2 },
  { at: "1,0", hex: 12 },
  { at: "2,0", hex: 7 },
  { at: "3,0", hex: 23 },
  { at: "6,0", hex: 20 },
];

function stateWith(
  attackers: GivenTribe,
  defenders: GivenTribe,
  hexes: ReadonlyArray<GivenHex> = MAP,
): GameState {
  return createStateFromGiven({ hexes, tribes: { 1: attackers, 2: defenders } });
}

function tribeOf(state: GameState, seat: Seat): Tribe | undefined {
  return state.tribes.find((tribe) => tribe.seat === seat);
}

const WARRIOR_TRIBE: GivenTribe = {
  units: [{ kind: "Warrior", at: "0,0" }, { at: "-1,0" }],
  strength: 2,
  resources: ATTACK_RESOURCES,
};

describe("attacking", () => {
  it("gives the attacking unit no home terrain bonus", () => {
    const state = stateWith(
      { ...WARRIOR_TRIBE, strength: 1, homeTerrain: "Forest" },
      { units: [{ at: "1,0" }, { at: "6,0" }], strength: 2 },
    );
    expect(apply(state, { type: "attack", by: 1, from: "0,0", to: "1,0" })).toEqual({
      ok: false,
      error: "strength_too_low",
    });
  });

  it("refuses an attack whose forage names a resource the full pool does not hold", () => {
    const state = stateWith(
      { ...WARRIOR_TRIBE, resources: { ...ATTACK_RESOURCES, Opportunity: 2 }, resourceLimit: 1 },
      { units: [{ at: "1,0" }, { at: "6,0" }] },
      MAP.map((hex) => (hex.at === "1,0" ? { at: "1,0", hex: 5 } : hex)),
    );
    expect(
      apply(state, { type: "attack", by: 1, from: "0,0", to: "1,0", makeRoom: "Idea" }),
    ).toEqual({ ok: false, error: "pool_full" });
  });

  it("lets the attacked player choose a unit to lose when its Health reaches 0", () => {
    const state = stateWith(WARRIOR_TRIBE, {
      units: [{ at: "1,0" }, { at: "6,0" }],
      strength: 0,
      health: 2,
    });
    const attacked = apply(state, { type: "attack", by: 1, from: "0,0", to: "1,0" });
    if (!attacked.ok) {
      throw new Error(attacked.error);
    }
    expect(attacked.value.waitingChoice).toEqual({ kind: "lose_unit", by: 2 });
    expect(tribeOf(attacked.value, 2)?.health).toBe(6);
    expect(apply(attacked.value, { type: "end_turn", by: 1 })).toEqual({
      ok: false,
      error: "not_your_turn",
    });
    const answered = apply(attacked.value, { type: "lose_unit", by: 2, at: "6,0" });
    expect(answered.ok && tribeOf(answered.value, 2)?.units.map((unit) => unit.at)).toEqual([
      "3,0",
    ]);
  });

  it("asks for no unit to lose when the attacked tribe keeps a single unit", () => {
    const state = stateWith(WARRIOR_TRIBE, { units: [{ at: "1,0" }], strength: 0, health: 1 });
    const attacked = apply(state, { type: "attack", by: 1, from: "0,0", to: "1,0" });
    expect(attacked.ok && attacked.value.waitingChoice).toBeNull();
  });
});
