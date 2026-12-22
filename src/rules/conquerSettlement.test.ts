import { describe, expect, it } from "vitest";
import type { Seat } from "../shared/Seat";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";
import type { GivenTribe } from "./GivenTribe";
import type { Tribe } from "./Tribe";

const RAIDERS: GivenTribe = {
  units: [{ kind: "Warrior", at: "0,0" }, { at: "-1,0" }],
  unlocked: ["Warrior", "settlement", "village"],
  strength: 3,
  action: 4,
  influence: 3,
  traditions: { "More resources": 1 },
  resources: { Opportunity: 1, Skill: 1, Morale: 1, Production: 1, Culture: 4 },
};

const SETTLED: GivenTribe = {
  units: [{ at: "1,0" }, { at: "6,0" }],
  settlements: [{ level: "settlement", at: "1,0" }],
};

const EMPTY_SETTLEMENT: GivenTribe = {
  units: [{ at: "6,0" }, { at: "7,0" }],
  settlements: [{ level: "settlement", at: "1,0" }],
};

function stateWith(attackers: GivenTribe, defenders: GivenTribe): GameState {
  return createStateFromGiven({
    hexes: [
      { at: "-1,0", hex: 16 },
      { at: "0,0", hex: 2 },
      { at: "1,0", hex: 12 },
      { at: "2,0", hex: 26 },
      { at: "3,0", hex: 23 },
      { at: "6,0", hex: 63 },
      { at: "7,0", hex: 61 },
    ],
    tribes: { 1: attackers, 2: defenders },
  });
}

function tribeAfter(state: GameState, action: Parameters<typeof apply>[1], seat: Seat): Tribe | undefined {
  const result = apply(state, action);
  return result.ok ? result.value.tribes.find((tribe) => tribe.seat === seat) : undefined;
}

describe("attacking a settlement", () => {
  it("refuses an attack on another tribe's settlement that does not say take or destroy", () => {
    const state = stateWith(RAIDERS, SETTLED);
    expect(apply(state, { type: "attack", by: 1, receivedAt: 0, from: "0,0", to: "1,0" })).toEqual({
      ok: false,
      error: "invalid_choice",
    });
  });

  it("refuses take or destroy on a hex without another tribe's settlement", () => {
    const state = stateWith(RAIDERS, { units: [{ at: "1,0" }, { at: "6,0" }] });
    expect(apply(state, { type: "attack", by: 1, receivedAt: 0, from: "0,0", to: "1,0", settlement: "take" })).toEqual({
      ok: false,
      error: "invalid_choice",
    });
  });

  it("refuses an attack on an empty hex without a settlement", () => {
    const state = stateWith(RAIDERS, { units: [{ at: "6,0" }] });
    expect(apply(state, { type: "attack", by: 1, receivedAt: 0, from: "0,0", to: "1,0" })).toEqual({
      ok: false,
      error: "no_enemy_there",
    });
  });

  it("takes Health from the owner of an empty settlement for the Strength it lacks", () => {
    const state = stateWith(RAIDERS, EMPTY_SETTLEMENT);
    const attack = { type: "attack", by: 1, receivedAt: 0, from: "0,0", to: "1,0", settlement: "destroy" } as const;
    expect(tribeAfter(state, attack, 2)?.health).toBe(6);
  });

  it("keeps a level the tribe already lost once on its list", () => {
    const state = stateWith(RAIDERS, { ...SETTLED, lostSettlements: ["settlement"] });
    const attack = { type: "attack", by: 1, receivedAt: 0, from: "0,0", to: "1,0", settlement: "destroy" } as const;
    expect(tribeAfter(state, attack, 2)?.lostSettlements).toEqual(["settlement"]);
  });

  it("takes a lost level off the attacker's list when it takes a settlement of that level", () => {
    const state = stateWith({ ...RAIDERS, lostSettlements: ["settlement", "village"] }, SETTLED);
    const attack = { type: "attack", by: 1, receivedAt: 0, from: "0,0", to: "1,0", settlement: "take" } as const;
    expect(tribeAfter(state, attack, 1)?.lostSettlements).toEqual(["village"]);
  });

  it("gives the attacker on its own settlement its Strength bonus", () => {
    const state = stateWith(
      { ...RAIDERS, strength: 1, settlements: [{ level: "settlement", at: "0,0" }] },
      { units: [{ at: "1,0" }, { at: "6,0" }], strength: 2 },
    );
    expect(tribeAfter(state, { type: "attack", by: 1, receivedAt: 0, from: "0,0", to: "1,0" }, 1)?.units).toContainEqual(
      expect.objectContaining({ kind: "Warrior", at: "1,0" }),
    );
  });
});
