import { describe, expect, it } from "vitest";
import type { HexKey } from "../shared/HexKey";
import type { Resource } from "../shared/Resource";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";
import type { GivenTribe } from "./GivenTribe";

const MAP = [
  { at: "0,0", hex: 2 },
  { at: "1,0", hex: 5 },
  { at: "0,1", hex: 13 },
  { at: "1,-1", hex: 64 },
  { at: "-1,0", hex: 79 },
  { at: "4,0", hex: 23 },
] as const;

function stateWith(first: GivenTribe): GameState {
  return createStateFromGiven({ hexes: MAP, tribes: { 1: first, 2: { units: [{ at: "4,0" }] } } });
}

function forage(state: GameState, at: HexKey, makeRoom?: Resource): ReturnType<typeof apply> {
  return apply(state, { type: "forage", by: 1, receivedAt: 0, at, ...(makeRoom === undefined ? {} : { makeRoom }) });
}

function foragedTribe(state: GameState, at: HexKey, makeRoom?: Resource): GameState["tribes"][number] | undefined {
  const result = forage(state, at, makeRoom);
  return result.ok ? result.value.tribes[0] : undefined;
}

const FULL_POOL = { Opportunity: 3, Morale: 3 } as const;

describe("foraging a hex", () => {
  it("refuses to forage Mountain Belt", () => {
    const state = stateWith({ units: [{ at: "-1,0" }, { at: "0,0" }] });
    expect(forage(state, "-1,0")).toEqual({ ok: false, error: "cannot_forage" });
  });

  it("loses a resource gained while the pool is full when nothing is given up", () => {
    const state = stateWith({ units: [{ at: "1,0" }, { at: "0,0" }], resources: FULL_POOL });
    expect(foragedTribe(state, "1,0")?.resources).toMatchObject({ ...FULL_POOL, Culture: 0 });
  });

  it("gives up the named resource to make room for the one gained", () => {
    const state = stateWith({ units: [{ at: "1,0" }, { at: "0,0" }], resources: FULL_POOL });
    expect(foragedTribe(state, "1,0", "Morale")?.resources).toMatchObject({
      Opportunity: 3,
      Morale: 2,
      Culture: 1,
    });
  });

  it("refuses to make room with a resource the tribe does not hold", () => {
    const state = stateWith({ units: [{ at: "1,0" }, { at: "0,0" }], resources: FULL_POOL });
    expect(forage(state, "1,0", "Skill")).toEqual({ ok: false, error: "pool_full" });
  });

  it("lets a Health cost take Health to 0, which becomes 6 with a unit to lose", () => {
    const state = stateWith({
      units: [{ at: "0,1" }, { at: "0,0" }],
      resources: { Skill: 2, Morale: 2 },
      health: 1,
    });
    const result = forage(state, "0,1");
    expect(result.ok && result.value.tribes[0]?.health).toBe(6);
    expect(result.ok && result.value.waitingChoice).toEqual({ kind: "lose_unit", by: 1 });
  });

  it("raises the board Strength at once and the Strength in effect from the next morning", () => {
    const state = stateWith({ units: [{ at: "1,-1" }, { at: "0,0" }], resources: { Opportunity: 6 } });
    const tribe = foragedTribe(state, "1,-1");
    expect(tribe?.strength).toBe(1);
    expect(tribe?.strengthInEffect).toBe(0);
    expect(tribe?.upgrades).toEqual({ Influence: 0, Strength: 1, Action: 0 });
  });

  it("raises an upgrade hex's cost by 3 for every upgrade of its kind", () => {
    const state = stateWith({
      units: [{ at: "1,-1" }, { at: "0,0" }],
      resources: { Opportunity: 6 },
      resourceLimit: 9,
      upgrades: { Strength: 1 },
    });
    expect(forage(state, "1,-1")).toEqual({ ok: false, error: "cannot_pay" });
    const affordable = stateWith({
      units: [{ at: "1,-1" }, { at: "0,0" }],
      resources: { Opportunity: 9 },
      resourceLimit: 9,
      upgrades: { Strength: 1 },
    });
    expect(foragedTribe(affordable, "1,-1")?.resources.Opportunity).toBe(0);
  });
  it("refuses to forage where the tribe has no unit", () => {
    const state = stateWith({ units: [{ at: "0,0" }, { at: "1,0" }] });
    expect(forage(state, "0,1")).toEqual({ ok: false, error: "no_such_unit" });
  });

  it("refuses to forage with a Warrior", () => {
    const state = stateWith({ units: [{ at: "0,0" }, { kind: "Warrior", at: "1,0" }] });
    expect(forage(state, "1,0")).toEqual({ ok: false, error: "no_such_unit" });
  });
});
