import { describe, expect, it } from "vitest";
import type { Seat } from "../shared/Seat";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";
import type { GivenHex } from "./GivenHex";
import type { GivenTribe } from "./GivenTribe";
import { MOVES_PER_TURN } from "./MOVES_PER_TURN";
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

const DEFENDERS: GivenTribe = { units: [{ at: "1,0" }, { at: "6,0" }], strength: 0 };

describe("attacking", () => {
  it("gives the attacking unit no home terrain bonus", () => {
    const state = stateWith(
      { ...WARRIOR_TRIBE, strength: 1, homeTerrain: "Forest" },
      { units: [{ at: "1,0" }, { at: "6,0" }], strength: 2 },
    );
    expect(apply(state, { type: "attack", by: 1, receivedAt: 0, from: "0,0", to: "1,0" })).toEqual({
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
      apply(state, { type: "attack", by: 1, receivedAt: 0, from: "0,0", to: "1,0", makeRoom: "Idea" }),
    ).toEqual({ ok: false, error: "pool_full" });
  });

  it("lets the attacked player choose a unit to lose when its Health reaches 0", () => {
    const state = stateWith(WARRIOR_TRIBE, {
      units: [{ at: "1,0" }, { at: "6,0" }],
      strength: 0,
      health: 2,
    });
    const attacked = apply(state, { type: "attack", by: 1, receivedAt: 0, from: "0,0", to: "1,0" });
    if (!attacked.ok) {
      throw new Error(attacked.error);
    }
    expect(attacked.value.waitingChoice).toEqual({ kind: "lose_unit", by: 2 });
    expect(tribeOf(attacked.value, 2)?.health).toBe(6);
    expect(apply(attacked.value, { type: "end_turn", by: 1, receivedAt: 0 })).toEqual({
      ok: false,
      error: "not_your_turn",
    });
    const answered = apply(attacked.value, { type: "lose_unit", by: 2, receivedAt: 0, at: "6,0" });
    expect(answered.ok && tribeOf(answered.value, 2)?.units.map((unit) => unit.at)).toEqual([
      "3,0",
    ]);
  });

  it("asks for no unit to lose when the attacked tribe keeps a single unit", () => {
    const state = stateWith(WARRIOR_TRIBE, { units: [{ at: "1,0" }], strength: 0, health: 1 });
    const attacked = apply(state, { type: "attack", by: 1, receivedAt: 0, from: "0,0", to: "1,0" });
    expect(attacked.ok && attacked.value.waitingChoice).toBeNull();
  });
  it("refuses an attack by a Human", () => {
    const state = stateWith(WARRIOR_TRIBE, DEFENDERS);
    expect(apply(state, { type: "attack", by: 1, receivedAt: 0, from: "-1,0", to: "0,0" })).toEqual({
      ok: false,
      error: "no_such_unit",
    });
  });

  it("refuses an attack on a hex that does not neighbour the attacker", () => {
    const state = stateWith(WARRIOR_TRIBE, DEFENDERS);
    expect(apply(state, { type: "attack", by: 1, receivedAt: 0, from: "0,0", to: "2,0" })).toEqual({
      ok: false,
      error: "not_neighbouring",
    });
  });

  it("refuses an attack on a hex that holds no enemy unit", () => {
    const state = stateWith(WARRIOR_TRIBE, DEFENDERS);
    expect(apply(state, { type: "attack", by: 1, receivedAt: 0, from: "0,0", to: "-1,0" })).toEqual({
      ok: false,
      error: "no_enemy_there",
    });
  });

  it("refuses an attack by a Warrior that has used its moves", () => {
    const state = stateWith(
      { ...WARRIOR_TRIBE, units: [{ kind: "Warrior", at: "0,0", movesUsed: MOVES_PER_TURN.Warrior }] },
      DEFENDERS,
    );
    expect(apply(state, { type: "attack", by: 1, receivedAt: 0, from: "0,0", to: "1,0" })).toEqual({
      ok: false,
      error: "no_move_left",
    });
  });

  it("refuses an attack on an enemy on a face-down hex", () => {
    const state = stateWith(
      WARRIOR_TRIBE,
      DEFENDERS,
      MAP.map((hex) => (hex.at === "1,0" ? { ...hex, faceDown: true } : hex)),
    );
    expect(apply(state, { type: "attack", by: 1, receivedAt: 0, from: "0,0", to: "1,0" })).toEqual({
      ok: false,
      error: "hex_face_down",
    });
  });

  it("refuses an attack the tribe cannot pay for", () => {
    const state = stateWith({ ...WARRIOR_TRIBE, resources: { Opportunity: 1, Skill: 1 } }, DEFENDERS);
    expect(apply(state, { type: "attack", by: 1, receivedAt: 0, from: "0,0", to: "1,0" })).toEqual({
      ok: false,
      error: "cannot_pay",
    });
  });
  it("adds a Leader tech bonus to a Human connected to the Leader", () => {
    const defenders: GivenTribe = {
      units: [{ at: "1,0" }, { kind: "Leader", at: "2,0" }, { at: "6,0" }],
      strength: 2,
    };
    const attack = { type: "attack", by: 1, receivedAt: 0, from: "0,0", to: "1,0" } as const;
    const withTech = stateWith({ ...WARRIOR_TRIBE, strength: 3 }, {
      ...defenders,
      cards: [{ card: 60, discovered: ["Hierarchy"], mastered: [], chosen: {} }],
    });
    expect(apply(withTech, attack)).toEqual({ ok: false, error: "strength_too_low" });
    expect(apply(stateWith({ ...WARRIOR_TRIBE, strength: 3 }, defenders), attack).ok).toBe(true);
  });

  it("lets the attacker brought to 0 Health by Throwing choose a unit to lose after the attacked player", () => {
    const state = stateWith(
      { ...WARRIOR_TRIBE, health: 1 },
      {
        ...DEFENDERS,
        health: 1,
        cards: [{ card: 2, discovered: ["Throwing"], mastered: [], chosen: {} }],
      },
    );
    const result = apply(state, { type: "attack", by: 1, receivedAt: 0, from: "0,0", to: "1,0" });
    expect(result.ok && result.value.waitingChoice).toEqual({ kind: "lose_unit", by: 2 });
    expect(result.ok && result.value.queuedChoices).toEqual([{ kind: "lose_unit", by: 1 }]);
  });
  it("gives the attack bonuses and the extra experience of the attacker's techs", () => {
    const state = stateWith(
      {
        ...WARRIOR_TRIBE,
        action: 2,
        experience: 0,
        cards: [
          { card: 143, discovered: ["War Capture"], mastered: [], chosen: {} },
          { card: 97, discovered: ["Warrior Culture"], mastered: [], chosen: {} },
        ],
      },
      { ...DEFENDERS, health: 8 },
    );
    const result = apply(state, { type: "attack", by: 1, receivedAt: 0, from: "0,0", to: "1,0" });
    const attackers = result.ok ? tribeOf(result.value, 1) : undefined;
    expect(attackers?.action).toBe(1);
    expect(attackers?.experience).toBe(2);
  });

  it("takes 1 more Health from the attacked tribe with Mask", () => {
    const state = stateWith(
      { ...WARRIOR_TRIBE, cards: [{ card: 85, discovered: ["Mask"], mastered: [], chosen: {} }] },
      { ...DEFENDERS, health: 8 },
    );
    const result = apply(state, { type: "attack", by: 1, receivedAt: 0, from: "0,0", to: "1,0" });
    expect(result.ok ? tribeOf(result.value, 2)?.health : undefined).toBe(5);
  });
});
