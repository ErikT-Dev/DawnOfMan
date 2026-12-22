import { describe, expect, it } from "vitest";
import type { EventCard } from "../shared/EventCard";
import type { GameIntent } from "../shared/GameIntent";
import type { Seat } from "../shared/Seat";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";
import type { GivenTribe } from "./GivenTribe";

const HEXES = [
  { at: "0,0", hex: 2 },
  { at: "1,0", hex: 12 },
  { at: "0,-1", hex: 13 },
  { at: "-1,0", hex: 16 },
  { at: "6,0", hex: 63 },
  { at: "7,0", hex: 61 },
] as const;

function rejectionOf(state: GameState, intent: GameIntent): string {
  const result = apply(state, { ...intent, by: 1, receivedAt: 0 });
  return result.ok ? "accepted" : result.error;
}

function stateWith(events: ReadonlyArray<EventCard>, firstTribe: GivenTribe): GameState {
  return createStateFromGiven({
    hexes: HEXES,
    events,
    tribes: { 1: firstTribe, 2: { units: [{ at: "6,0" }, { at: "7,0" }] } },
  });
}

function afterIntent(state: GameState, intent: GameIntent, by: Seat = 1): GameState {
  const result = apply(state, { ...intent, by, receivedAt: 0 });
  if (!result.ok) {
    throw new Error(result.error);
  }
  return result.value;
}

function firstTribeOf(state: GameState): GameState["tribes"][number] {
  const [tribe] = state.tribes;
  if (tribe === undefined) {
    throw new Error("no tribe");
  }
  return tribe;
}

function foodAfterTurn(state: GameState): number {
  return firstTribeOf(afterIntent(state, { type: "end_turn" })).food;
}

function withCity(events: ReadonlyArray<EventCard>): GameState {
  return stateWith(events, {
    units: [{ at: "1,0" }, { at: "0,0" }],
    resources: { Skill: 2, Morale: 2 },
    settlements: [{ level: "city", at: "0,-1" }],
    food: 8,
    traditions: { "Better storage": 1 },
  });
}

function foodAfterHunt(events: ReadonlyArray<EventCard>): number {
  const state = stateWith(events, { units: [{ at: "0,0" }, { at: "1,0" }], food: 0 });
  return firstTribeOf(afterIntent(state, { type: "hunt", at: "0,0" })).food;
}

describe("the Easy going spot", () => {
  const onMeadows = stateWith(["Empty", "Meadows", "Empty"], {
    units: [{ at: "0,0" }, { kind: "Warrior", at: "-1,0" }],
    action: 3,
  });

  it("makes the first Human move onto such a hex free and keeps the unit's move", () => {
    const moved = firstTribeOf(afterIntent(onMeadows, { type: "move", from: "0,0", to: "1,0" }));
    expect([moved.action, moved.isEasyGoingMoveUsed, moved.units[0]?.movesUsed]).toEqual([
      3,
      true,
      0,
    ]);
  });

  it("gives a Warrior's move onto such a hex no discount", () => {
    const state = stateWith(["Empty", "Meadows", "Empty"], {
      units: [{ at: "0,0" }, { kind: "Warrior", at: "-1,0" }, { at: "1,-1" }],
      action: 3,
    });
    const moved = firstTribeOf(afterIntent(state, { type: "move", from: "-1,0", to: "0,-1" }));
    expect([moved.action, moved.isEasyGoingMoveUsed]).toEqual([2, false]);
  });

  it("frees the Easy going move again when the player's turn comes back", () => {
    const moved = afterIntent(onMeadows, { type: "move", from: "0,0", to: "1,0" });
    const nextTurn = afterIntent(afterIntent(moved, { type: "end_turn" }), { type: "end_turn" }, 2);
    expect(firstTribeOf(nextTurn).isEasyGoingMoveUsed).toBe(false);
  });

  it("gives no Food at the end of the turn without a unit on such a hex", () => {
    const calm = stateWith(["Empty", "Empty", "Empty"], { units: [{ at: "1,0" }, { at: "0,0" }] });
    const easy = stateWith(["Empty", "Meadows", "Empty"], { units: [{ at: "1,0" }, { at: "0,0" }] });
    expect(foodAfterTurn(easy) - foodAfterTurn(calm)).toBe(1);
  });
});

describe("the Plenty spot", () => {
  const onProduction = stateWith(["Empty", "Empty", "Berries"], {
    units: [{ at: "0,-1" }, { at: "0,0" }],
    resources: { Production: 1, Skill: 2, Morale: 2 },
  });

  it("refuses a forage of a Production hex without a choice", () => {
    expect(rejectionOf(onProduction, { type: "forage", at: "0,-1" })).toBe("invalid_choice");
  });

  it("refuses a choice where the hex offers none", () => {
    expect(rejectionOf(onProduction, { type: "forage", at: "0,0", choice: "Food" })).toBe(
      "invalid_choice",
    );
  });

  it("gives a city on a Production hex 1 Food at the end of the turn", () => {
    expect(
      foodAfterTurn(withCity(["Empty", "Empty", "Berries"])) -
        foodAfterTurn(withCity(["Empty", "Empty", "Empty"])),
    ).toBe(1);
  });

  it("gives 1 more Food for a hunt", () => {
    expect(
      foodAfterHunt(["Empty", "Empty", "Forest"]) - foodAfterHunt(["Empty", "Empty", "Empty"]),
    ).toBe(1);
  });

  it("gives the chosen resource on a Production hex", () => {
    const state = stateWith(["Empty", "Empty", "Berries"], {
      units: [{ at: "0,-1" }, { at: "0,0" }],
      resources: { Production: 1, Skill: 2, Morale: 2 },
    });
    const foraged = firstTribeOf(afterIntent(state, { type: "forage", at: "0,-1", choice: "Culture" }));
    expect([foraged.resources.Production, foraged.resources.Culture]).toEqual([3, 1]);
  });
});
