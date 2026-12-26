import { describe, expect, it } from "vitest";
import type { HexKey } from "../shared/HexKey";
import type { Seat } from "../shared/Seat";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";
import type { GivenTribe } from "./GivenTribe";
import { viewFor } from "./viewFor";

const MAP = [
  { at: "0,0", hex: 1 },
  { at: "1,0", hex: 2 },
  { at: "1,-1", hex: 15 },
  { at: "-1,0", hex: 17 },
  { at: "0,1", hex: 5 },
  { at: "0,-1", hex: 3 },
  { at: "4,0", hex: 23 },
] as const;

const OTHER_TRIBE: GivenTribe = { units: [{ at: "4,0" }] };

function stateWith(first: GivenTribe): GameState {
  return createStateFromGiven({ hexes: MAP, tribes: { 1: first, 2: OTHER_TRIBE } });
}

const TWO_HUMANS: GivenTribe = {
  units: [{ at: "0,0" }, { at: "1,0" }],
  resources: { Birth: 2 },
  food: 6,
};

function create(state: GameState, at: HexKey, by: Seat = 1): ReturnType<typeof apply> {
  return apply(state, { type: "create", by, receivedAt: 0, parents: ["0,0", "1,0"], at });
}

function created(state: GameState, at: HexKey): GameState {
  const result = create(state, at);
  if (!result.ok) {
    throw new Error(`creating at ${at} was rejected with ${result.error}`);
  }
  return result.value;
}

function endedTurn(state: GameState): GameState {
  const result = apply(state, { type: "end_turn", by: state.turn, receivedAt: 0 });
  if (!result.ok) {
    throw new Error(`ending the turn was rejected with ${result.error}`);
  }
  return result.value;
}

function newUnitIn(seen: GameState, seat: Seat): boolean | undefined {
  return viewFor(seen, seat, 0).tribes[0]?.units.find((unit) => unit.at === "0,1")?.isNew;
}

describe("creating a Human", () => {
  it("places the new Human from the parent it could move from when the other could not", () => {
    const tribe = created(stateWith(TWO_HUMANS), "1,-1").tribes[0];
    expect(tribe?.units.map((unit) => unit.at)).toEqual(["0,0", "1,0", "1,-1"]);
    expect(tribe?.action).toBe(2);
  });

  it("refuses a hex that only a parent which could not move onto it stands next to", () => {
    expect(create(stateWith(TWO_HUMANS), "-1,0")).toEqual({ ok: false, error: "cannot_enter" });
  });

  it("refuses a hex where a unit stands", () => {
    const state = stateWith({ ...TWO_HUMANS, units: [{ at: "0,0" }, { at: "1,0" }, { at: "0,1", kind: "Warrior" }] });
    expect(create(state, "0,1")).toEqual({ ok: false, error: "hex_occupied" });
  });

  it("refuses a parent of another tribe", () => {
    const state = stateWith(TWO_HUMANS);
    expect(apply(state, { type: "create", by: 1, receivedAt: 0, parents: ["0,0", "4,0"], at: "0,1" })).toEqual({
      ok: false,
      error: "no_such_unit",
    });
  });

  it("refuses the same Human named as both parents", () => {
    const state = stateWith(TWO_HUMANS);
    expect(apply(state, { type: "create", by: 1, receivedAt: 0, parents: ["0,0", "0,0"], at: "0,1" })).toEqual({
      ok: false,
      error: "not_neighbouring",
    });
  });

  it("refuses a new Human as a parent in the turn it was created", () => {
    const state = created(stateWith({ ...TWO_HUMANS, resources: { Birth: 5 } }), "0,1");
    expect(apply(state, { type: "create", by: 1, receivedAt: 0, parents: ["0,0", "0,1"], at: "0,-1" })).toEqual({
      ok: false,
      error: "unit_just_created",
    });
  });

  it("refuses a create in another player's turn", () => {
    expect(create(stateWith(TWO_HUMANS), "0,1", 2)).toEqual({ ok: false, error: "not_your_turn" });
  });

  it("marks the new Human as new in every view until its tribe's next morning", () => {
    const state = created(stateWith(TWO_HUMANS), "0,1");
    expect(newUnitIn(state, 1)).toBe(true);
    expect(newUnitIn(state, 2)).toBe(true);
    const otherTurn = endedTurn(state);
    expect(newUnitIn(otherTurn, 2)).toBe(true);
    expect(newUnitIn(endedTurn(otherTurn), 1)).toBe(false);
  });

  it("refuses scouting with the new Human in the turn it was created", () => {
    const state = created(stateWith({ ...TWO_HUMANS, influence: 1 }), "0,1");
    expect(apply(state, { type: "start_scouting", by: 1, receivedAt: 0, unit: "0,1", at: "-1,2" })).toEqual({
      ok: false,
      error: "unit_just_created",
    });
  });
});
