import { describe, expect, it } from "vitest";
import type { Seat } from "../shared/Seat";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameAction } from "./GameAction";
import type { GameState } from "./GameState";
import type { GivenHex } from "./GivenHex";
import type { GivenTribe } from "./GivenTribe";
import type { Tribe } from "./Tribe";
import { viewFor } from "./viewFor";

const BLOCKED_LINE_MAP: ReadonlyArray<GivenHex> = [
  { at: "-1,0", hex: 16 },
  { at: "0,0", hex: 2 },
  { at: "1,0", hex: 12 },
  { at: "2,0", hex: 7 },
  { at: "2,-1", hex: 9 },
  { at: "3,-2", hex: 23 },
  { at: "1,-1", hex: 19 },
  { at: "0,1", hex: 3 },
  { at: "1,1", hex: 5 },
  { at: "6,0", hex: 20 },
];

const ATTACKERS: GivenTribe = {
  units: [{ kind: "Warrior", at: "0,0" }, { at: "-1,0" }],
  strength: 2,
  food: 0,
  resources: { Opportunity: 1, Skill: 1, Morale: 1 },
};

const DEFENDERS: GivenTribe = { units: [{ at: "1,0" }, { at: "6,0" }], strength: 3 };

function applied(state: GameState, action: GameAction): GameState {
  const result = apply(state, action);
  if (!result.ok) {
    throw new Error(result.error);
  }
  return result.value;
}

function tribeOf(state: GameState, seat: Seat): Tribe | undefined {
  return state.tribes.find((tribe) => tribe.seat === seat);
}

function attackedWithBlockedLine(): GameState {
  const state = createStateFromGiven({
    hexes: BLOCKED_LINE_MAP,
    tribes: { 1: ATTACKERS, 2: DEFENDERS },
  });
  return applied(state, { type: "attack", by: 1, receivedAt: 0, from: "0,0", to: "1,0" });
}

describe("the escape choice", () => {
  it("offers the free straight lines and holds the rest of the attack until it is answered", () => {
    const waiting = attackedWithBlockedLine();
    expect(waiting.waitingChoice).toEqual({
      kind: "escape",
      by: 2,
      at: "1,0",
      paths: [["2,-1", "3,-2"]],
    });
    expect(viewFor(waiting, 1, 0).waitingChoice).toEqual(waiting.waitingChoice);
    const attackers = tribeOf(waiting, 1);
    expect(attackers?.action).toBe(0);
    expect(attackers?.experience).toBe(0);
    expect(attackers?.units.find((unit) => unit.kind === "Warrior")).toMatchObject({
      at: "0,0",
      isTapped: false,
    });
    expect(tribeOf(waiting, 2)?.units.map((unit) => unit.at)).toEqual(["1,0", "6,0"]);
  });

  it("completes the attack once the attacked player has chosen", () => {
    const escaped = applied(attackedWithBlockedLine(), {
      type: "escape",
      by: 2, receivedAt: 0,
      path: ["2,-1", "3,-2"],
    });
    expect(escaped.waitingChoice).toBeNull();
    expect(escaped.attackAwaitingEscape).toBeNull();
    expect(tribeOf(escaped, 1)?.experience).toBe(1);
    expect(tribeOf(escaped, 1)?.units.find((unit) => unit.kind === "Warrior")).toMatchObject({
      at: "1,0",
      isTapped: true,
      movesUsed: 1,
    });
    expect(applied(escaped, { type: "end_turn", by: 1, receivedAt: 0 }).turn).toBe(2);
  });

  it("refuses the attacked player's other actions while the escape waits", () => {
    const waiting = attackedWithBlockedLine();
    expect(apply(waiting, { type: "lose_unit", by: 2, receivedAt: 0, at: "6,0" })).toEqual({
      ok: false,
      error: "invalid_choice",
    });
    expect(apply(waiting, { type: "move", by: 2, receivedAt: 0, from: "6,0", to: "1,0" })).toEqual({
      ok: false,
      error: "invalid_choice",
    });
  });

  it("refuses a path longer than the offered escapes", () => {
    expect(
      apply(attackedWithBlockedLine(), { type: "escape", by: 2, receivedAt: 0, path: ["2,-1", "3,-2", "4,-3"] }),
    ).toEqual({ ok: false, error: "invalid_choice" });
  });

  it("refuses an escape when no escape choice waits", () => {
    const state = createStateFromGiven({
      hexes: BLOCKED_LINE_MAP,
      tribes: { 1: ATTACKERS, 2: DEFENDERS },
    });
    expect(apply(state, { type: "escape", by: 1, receivedAt: 0, path: ["1,1", "2,1"] })).toEqual({
      ok: false,
      error: "invalid_choice",
    });
  });

  it("lets both tribes choose a unit to lose when Throwing also takes the attacker's Health to 0", () => {
    const state = createStateFromGiven({
      hexes: [
        { at: "-1,0", hex: 16 },
        { at: "0,0", hex: 2 },
        { at: "1,0", hex: 11 },
        { at: "2,0", hex: 7 },
        { at: "3,0", hex: 23 },
        { at: "6,0", hex: 20 },
      ],
      tribes: {
        1: { ...ATTACKERS, health: 1 },
        2: {
          ...DEFENDERS,
          health: 1,
          cards: [{ card: 2, discovered: ["Throwing"], mastered: [], chosen: {} }],
        },
      },
    });
    const attacked = applied(state, { type: "attack", by: 1, receivedAt: 0, from: "0,0", to: "1,0" });
    expect(attacked.waitingChoice).toEqual({ kind: "lose_unit", by: 2 });
    expect(tribeOf(attacked, 1)?.health).toBe(6);
    const defenderChose = applied(attacked, { type: "lose_unit", by: 2, receivedAt: 0, at: "6,0" });
    expect(defenderChose.waitingChoice).toEqual({ kind: "lose_unit", by: 1 });
    const attackerChose = applied(defenderChose, { type: "lose_unit", by: 1, receivedAt: 0, at: "-1,0" });
    expect(attackerChose.waitingChoice).toBeNull();
    expect(attackerChose.queuedChoices).toEqual([]);
    expect(tribeOf(attackerChose, 1)?.units.map((unit) => unit.at)).toEqual(["1,0"]);
  });
  it("offers paths with a third hex to a tribe with Watch Tower when no straight line is free", () => {
    const state = createStateFromGiven({
      hexes: [
        { at: "-1,0", hex: 16 },
        { at: "0,0", hex: 2 },
        { at: "1,0", hex: 12 },
        { at: "2,0", hex: 7 },
        { at: "2,-1", hex: 9 },
        { at: "3,-1", hex: 23 },
        { at: "6,0", hex: 20 },
      ],
      tribes: { 1: ATTACKERS, 2: { ...DEFENDERS, complete: [132] } },
    });
    const waiting = applied(state, { type: "attack", by: 1, receivedAt: 0, from: "0,0", to: "1,0" });
    const offered = waiting.waitingChoice?.kind === "escape" ? waiting.waitingChoice.paths : [];
    expect(offered).toContainEqual(["2,0", "2,-1", "3,-1"]);
    expect(offered).toContainEqual(["2,0", "3,-1"]);
    expect(offered.every((path) => path.length === 2 || path.length === 3)).toBe(true);
    const escaped = applied(waiting, { type: "escape", by: 2, receivedAt: 0, path: ["2,0", "2,-1", "3,-1"] });
    expect(tribeOf(escaped, 2)?.resources.Opportunity).toBe(1);
  });

  it("offers every free straight line to a tribe with Planning", () => {
    const state = createStateFromGiven({
      hexes: BLOCKED_LINE_MAP,
      tribes: { 1: ATTACKERS, 2: { ...DEFENDERS, complete: [17] } },
    });
    const waiting = applied(state, { type: "attack", by: 1, receivedAt: 0, from: "0,0", to: "1,0" });
    expect(waiting.waitingChoice).toEqual({ kind: "escape", by: 2, at: "1,0", paths: [["2,-1", "3,-2"]] });
  });
});
