import { describe, expect, it } from "vitest";
import type { Seat } from "../shared/Seat";
import { apply } from "./apply";
import { createMatch } from "./createMatch";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameAction } from "./GameAction";
import type { GameState } from "./GameState";
import type { GivenTribe } from "./GivenTribe";
import type { Tribe } from "./Tribe";
import { updateTribe } from "./updateTribe";
import { viewFor } from "./viewFor";

const MAP = [
  { at: "0,0", hex: 2 },
  { at: "-1,0", hex: 16 },
  { at: "1,0", hex: 12 },
  { at: "2,0", hex: 7 },
  { at: "3,0", hex: 23 },
  { at: "4,0", hex: 40 },
  { at: "0,1", hex: 4 },
  { at: "0,-1", hex: 9 },
  { at: "-1,1", hex: 20 },
  { at: "-2,0", hex: 72 },
  { at: "6,0", hex: 63 },
  { at: "7,0", hex: 61 },
] as const;

const OTHERS: GivenTribe = { units: [{ at: "6,0" }, { at: "7,0" }], food: 6 };

const RAIDERS: GivenTribe = {
  units: [{ kind: "Warrior", at: "0,0" }, { at: "-1,0" }],
  settlements: [{ level: "village", at: "-2,0" }],
  unlocked: ["Warrior", "settlement", "village"],
  strength: 3,
  action: 4,
  influence: 3,
  traditions: { "More resources": 1 },
  resources: { Opportunity: 1, Skill: 1, Morale: 1, Production: 1, Culture: 4 },
};

const RAIDED: GivenTribe = {
  units: [{ at: "1,0" }, { at: "6,0" }],
  settlements: [{ level: "settlement", at: "1,0" }],
};

function stateWith(first: GivenTribe, second: GivenTribe = OTHERS): GameState {
  return createStateFromGiven({ hexes: MAP, tribes: { 1: first, 2: second } });
}

function nameOf(tribe: Tribe, id: number): string {
  const unit = tribe.units.find((candidate) => candidate.id === id);
  const settlement = tribe.settlements.find((candidate) => candidate.id === id);
  return unit === undefined
    ? `${String(settlement?.level)} at ${String(settlement?.at)}`
    : `${unit.kind} at ${unit.at}`;
}

function orderOf(state: GameState, seat: Seat = 1): ReadonlyArray<string> {
  return state.tribes
    .filter((tribe) => tribe.seat === seat)
    .flatMap((tribe) => tribe.pieceOrder.map((id) => nameOf(tribe, id)));
}

function orderedAs(state: GameState, names: ReadonlyArray<string>): GameState {
  return updateTribe(state, 1, (tribe) => ({
    ...tribe,
    pieceOrder: [...tribe.pieceOrder].sort(
      (first, second) => names.indexOf(nameOf(tribe, first)) - names.indexOf(nameOf(tribe, second)),
    ),
  }));
}

function applied(state: GameState, action: GameAction): GameState {
  const result = apply(state, action);
  if (!result.ok) {
    throw new Error(result.error);
  }
  return result.value;
}

function attacked(settlement: "take" | "destroy"): GameState {
  const state = orderedAs(stateWith(RAIDERS, RAIDED), [
    "village at -2,0",
    "Warrior at 0,0",
    "Human at -1,0",
  ]);
  return applied(state, { type: "attack", by: 1, receivedAt: 0, from: "0,0", to: "1,0", settlement });
}

describe("the order of a tribe's units and settlements", () => {
  it("begins with every unit of a new match, each with its own number", () => {
    for (const tribe of createMatch(4, 1, 0).state.tribes) {
      expect(tribe.pieceOrder).toEqual(tribe.units.map(({ id }) => id));
      expect(new Set(tribe.pieceOrder).size).toBe(tribe.units.length);
    }
  });

  it("puts a new unit right after the last unit", () => {
    const state = orderedAs(
      stateWith({
        units: [{ at: "0,0" }, { at: "-1,0" }],
        settlements: [
          { level: "settlement", at: "0,0" },
          { level: "village", at: "2,0" },
        ],
        resources: { Birth: 2 },
      }),
      ["Human at 0,0", "village at 2,0", "Human at -1,0", "settlement at 0,0"],
    );
    const parents = ["0,0", "-1,0"] as const;
    expect(orderOf(applied(state, { type: "create", by: 1, receivedAt: 0, parents, at: "-1,1" }))).toEqual([
      "Human at 0,0",
      "village at 2,0",
      "Human at -1,0",
      "Human at -1,1",
      "settlement at 0,0",
    ]);
  });

  it("puts a new settlement at the end and keeps an upgraded one in its place", () => {
    const settler: GivenTribe = {
      units: [{ at: "0,0" }, { at: "-1,0" }],
      unlocked: ["settlement", "village"],
      influence: 2,
      traditions: { "More resources": 1 },
      resources: { Production: 1, Culture: 4 },
    };
    const site = { by: 1, receivedAt: 0, at: "0,0", helper: "-1,0" } as const;
    const village = { level: "village", at: "2,0" } as const;
    const building = orderedAs(stateWith({ ...settler, settlements: [village] }), ["village at 2,0"]);
    expect(orderOf(applied(building, { type: "build", ...site })).at(-1)).toBe("settlement at 0,0");

    const settlement = { level: "settlement", at: "0,0" } as const;
    const upgrading = orderedAs(stateWith({ ...settler, settlements: [settlement] }), [
      "settlement at 0,0",
      "Human at 0,0",
      "Human at -1,0",
    ]);
    expect(orderOf(applied(upgrading, { type: "upgrade", ...site }))).toEqual([
      "village at 0,0",
      "Human at 0,0",
      "Human at -1,0",
    ]);
  });

  it("moves up when a unit is lost, whose number no later unit gets", () => {
    const state = orderedAs(
      stateWith({
        units: [{ at: "-1,0" }, { at: "1,0" }, { at: "0,0" }],
        food: 0,
        health: 1,
      }),
      ["Human at 1,0", "Human at 0,0", "Human at -1,0"],
    );
    const ended = applied(state, { type: "end_turn", by: 1, receivedAt: 0 });
    const left = applied(ended, { type: "lose_unit", by: 1, receivedAt: 0, at: "0,0" });
    expect(orderOf(left)).toEqual(["Human at 1,0", "Human at -1,0"]);
    expect(left.tribes[0]?.nextPieceId).toBe(4);
  });

  it("keeps the place of a unit that moves or is trained", () => {
    const state = stateWith({
      units: [{ at: "0,0" }, { at: "-1,0" }, { at: "2,0" }],
      unlocked: ["Warrior"],
      resources: { Production: 1, Birth: 1, Morale: 3 },
    });
    const moved = applied(state, { type: "move", by: 1, receivedAt: 0, from: "0,0", to: "1,0" });
    expect(orderOf(moved)).toEqual(["Human at 1,0", "Human at -1,0", "Human at 2,0"]);
    const trained = applied(state, { type: "train", by: 1, receivedAt: 0, at: "0,0" });
    expect(orderOf(trained)).toEqual(["Warrior at 0,0", "Human at -1,0", "Human at 2,0"]);
  });

  it("gives a conquered settlement the last place of its new tribe and none in the old one", () => {
    const taken = attacked("take");
    expect(orderOf(taken)).toEqual([
      "village at -2,0",
      "Warrior at 1,0",
      "Human at -1,0",
      "settlement at 1,0",
    ]);
    expect(orderOf(taken, 2)).toEqual(["Human at 3,0", "Human at 6,0"]);
  });

  it("drops a destroyed settlement", () => {
    const destroyed = attacked("destroy");
    expect(orderOf(destroyed)).toEqual(["village at -2,0", "Warrior at 1,0", "Human at -1,0"]);
    expect(orderOf(destroyed, 2)).toEqual(["Human at 3,0", "Human at 6,0"]);
  });

  it("drops a unit that cannot escape", () => {
    const attack = { type: "attack", by: 1, receivedAt: 0, from: "0,0", to: "1,0" } as const;
    const surrounded = createStateFromGiven({
      hexes: [
        { at: "0,0", hex: 2 },
        { at: "1,0", hex: 12 },
        { at: "6,0", hex: 63 },
      ],
      tribes: {
        1: { ...RAIDERS, units: [{ kind: "Warrior", at: "0,0" }], settlements: [] },
        2: { units: [{ at: "1,0" }, { at: "6,0" }] },
      },
    });
    expect(orderOf(applied(surrounded, attack), 2)).toEqual(["Human at 6,0"]);
  });

  it("is empty for a tribe that has left", () => {
    const left = applied(createMatch(3, 1, 0).state, {
      type: "leave_match",
      by: 2,
      seats: [2],
      receivedAt: 0,
    });
    expect(orderOf(left, 2)).toEqual([]);
  });

  it("shows no number or order of the units and settlements of any tribe", () => {
    const state = createStateFromGiven({
      hexes: [{ at: "0,0", hex: 2 }],
      tribes: { 1: { units: [{ at: "0,0" }], settlements: [{ level: "settlement", at: "0,0" }] } },
    });
    const [shown] = viewFor(state, 2, 0).tribes;
    expect([shown?.units, shown?.settlements].flat().map((piece) => Object.keys(piece ?? {}))).toEqual([
      ["kind", "at", "movesUsed", "isTapped", "isNew"],
      ["level", "at"],
    ]);
    expect(Object.keys(shown ?? {})).not.toContain("pieceOrder");
  });

  it("is changed by its player at any time, and shown with the same numbers after a move", () => {
    const start = stateWith({
      units: [{ at: "0,0" }, { at: "-1,0" }],
      settlements: [{ level: "village", at: "2,0" }],
    });
    const changed = applied(start, { type: "change_order", by: 1, receivedAt: 0, order: [3, 2, 1] });
    const moved = applied(changed, { type: "move", by: 1, receivedAt: 0, from: "0,0", to: "1,0" });
    const { pieces, actionChecks } = viewFor(moved, 1, 0).own;
    expect(pieces).toEqual([
      { kind: "settlement", id: 3, level: "village", at: "2,0" },
      { kind: "unit", id: 2, unitKind: "Human", at: "-1,0" },
      { kind: "unit", id: 1, unitKind: "Human", at: "1,0" },
    ]);
    expect(actionChecks.units.map(({ unit }) => unit)).toEqual(["-1,0", "1,0"]);
  });

  it("changes nothing else when it is changed in another player's turn after that turn's deadline", () => {
    const start = stateWith({ units: [{ at: "0,0" }] });
    const change = { type: "change_order", by: 2, receivedAt: 9_000_000, order: [2, 1] } as const;
    const expected = updateTribe(start, 2, (tribe) => ({ ...tribe, pieceOrder: [2, 1] }));
    expect(applied(start, change)).toEqual(expected);
  });
});
