import { describe, expect, it } from "vitest";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";
import type { GivenTribe } from "./GivenTribe";
import { upkeepLevelOf } from "./upkeepLevelOf";

const BUILDER: GivenTribe = {
  units: [{ at: "0,0" }, { at: "1,0" }],
  unlocked: ["settlement", "village", "city"],
  influence: 2,
  resources: { Production: 1, Culture: 4 },
};

function stateWith(first: GivenTribe, second: GivenTribe = { units: [{ at: "6,0" }] }): GameState {
  return createStateFromGiven({
    hexes: [
      { at: "0,0", hex: 2 },
      { at: "1,0", hex: 12 },
      { at: "2,0", hex: 26 },
      { at: "-1,0", hex: 16 },
      { at: "6,0", hex: 23 },
    ],
    tribes: { 1: first, 2: second },
  });
}

function build(state: GameState): ReturnType<typeof apply> {
  return apply(state, { type: "build", by: 1, receivedAt: 0, at: "0,0", helper: "1,0" });
}

function tribeOf(result: ReturnType<typeof apply>): GameState["tribes"][number] | undefined {
  return result.ok ? result.value.tribes[0] : undefined;
}

describe("building, upgrading and rebuilding settlements", () => {
  it("refuses a builder that is not a Human", () => {
    const state = stateWith({ ...BUILDER, units: [{ at: "0,0", kind: "Warrior" }, { at: "1,0" }] });
    expect(build(state)).toEqual({ ok: false, error: "no_such_unit" });
  });

  it("refuses a helper that is tapped", () => {
    const state = stateWith({ ...BUILDER, units: [{ at: "0,0" }, { at: "1,0", isTapped: true }] });
    expect(build(state)).toEqual({ ok: false, error: "unit_tapped" });
  });

  it("refuses to build on a hex that already holds a settlement of another tribe", () => {
    const state = stateWith(BUILDER, {
      units: [{ at: "6,0" }],
      settlements: [{ level: "settlement", at: "0,0" }],
    });
    expect(build(state)).toEqual({ ok: false, error: "cannot_build_here" });
  });

  it("builds next to a settlement that is not a village or city", () => {
    const state = stateWith(BUILDER, {
      units: [{ at: "6,0" }],
      settlements: [{ level: "settlement", at: "-1,0" }],
    });
    expect(tribeOf(build(state))?.settlements).toEqual([{ level: "settlement", at: "0,0" }]);
  });

  it("refuses to upgrade a city", () => {
    const state = stateWith({ ...BUILDER, settlements: [{ level: "city", at: "0,0" }] });
    expect(apply(state, { type: "upgrade", by: 1, receivedAt: 0, at: "0,0", helper: "1,0" })).toEqual({
      ok: false,
      error: "cannot_build_here",
    });
  });

  it("takes a rebuilt level off the lost levels", () => {
    const state = stateWith({
      ...BUILDER,
      unlocked: [],
      lostSettlements: ["settlement", "village"],
      resources: { Culture: 2 },
    });
    const rebuilt = apply(state, {
      type: "rebuild",
      by: 1, receivedAt: 0,
      at: "0,0",
      helper: "1,0",
      level: "settlement",
    });
    expect(tribeOf(rebuilt)?.lostSettlements).toEqual(["village"]);
  });

  it("refuses to rebuild a lost level while the tribe has a piece of it", () => {
    const state = stateWith({
      ...BUILDER,
      settlements: [{ level: "village", at: "2,0" }],
      lostSettlements: ["village"],
    });
    expect(
      apply(state, { type: "rebuild", by: 1, receivedAt: 0, at: "0,0", helper: "1,0", level: "village" }),
    ).toEqual({ ok: false, error: "piece_in_use" });
  });

  it("waits for a unit to be lost when the build costs the last Health", () => {
    const built = build(stateWith({ ...BUILDER, health: 1 }));
    expect(built.ok && built.value.waitingChoice).toEqual({ kind: "lose_unit", by: 1 });
  });

  it("raises the upkeep level by 1 for every settlement after the first", () => {
    const tribe = stateWith({
      ...BUILDER,
      settlements: [
        { level: "village", at: "2,0" },
        { level: "settlement", at: "-1,0" },
      ],
    }).tribes[0];
    expect(tribe === undefined ? undefined : upkeepLevelOf(tribe)).toBe(7);
  });
});
