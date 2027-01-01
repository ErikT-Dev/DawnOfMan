import { describe, expect, it } from "vitest";
import { apply } from "../../src/rules/apply.ts";
import { createStateFromGiven } from "../../src/rules/createStateFromGiven.ts";
import type { GameAction } from "../../src/rules/GameAction.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import type { GivenTribe } from "../../src/rules/GivenTribe.ts";
import type { Tribe } from "../../src/rules/Tribe.ts";
import { findForecastProblems } from "./findForecastProblems.ts";

const END_TURN: GameAction = { type: "end_turn", by: 1, receivedAt: 0 };

function matchOf(tribe: GivenTribe): GameState {
  return createStateFromGiven({
    hexes: [
      { at: "0,0", hex: 2 },
      { at: "-1,0", hex: 16 },
      { at: "1,0", hex: 12 },
      { at: "5,0", hex: 23 },
    ],
    events: ["Empty", "Forest", "Empty"],
    tribes: { 1: tribe, 2: { units: [{ at: "5,0" }], food: 6 } },
  });
}

function endedTurn(state: GameState): GameState {
  const ended = apply(state, END_TURN);
  if (!ended.ok) {
    throw new Error(ended.error);
  }
  return ended.value;
}

function withFirstTribe(state: GameState, changes: Partial<Tribe>): GameState {
  return {
    ...state,
    tribes: state.tribes.map((tribe) => (tribe.seat === 1 ? { ...tribe, ...changes } : tribe)),
  };
}

function idsOf(
  before: GameState,
  after: GameState,
  action: GameAction = END_TURN,
): ReadonlyArray<string> {
  return findForecastProblems(before, after, action).map(({ id }) => id);
}

describe("the simulator's check of the forecast", () => {
  const fed = matchOf({ units: [{ at: "0,0" }, { at: "1,0" }], food: 6 });

  it("accepts the end of a turn with enough Food, too little Food and a unit lost", () => {
    const starving = matchOf({ units: [{ at: "0,0" }, { at: "1,0" }], food: 1 });
    const losing = matchOf({ units: [{ at: "0,0" }, { at: "1,0" }], food: 0, health: 3 });
    expect([fed, starving, losing].flatMap((state) => idsOf(state, endedTurn(state)))).toEqual([]);
  });

  it("finds Food, Health or a unit lost that no view announced", () => {
    const after = endedTurn(fed);
    const wrong = [{ food: 0 }, { health: 7 }, { units: [] }].map((changes) =>
      withFirstTribe(after, changes),
    );
    expect(wrong.map((state) => idsOf(fed, state))).toEqual([
      ["forecast-matches-the-end-of-turn"],
      ["forecast-matches-the-end-of-turn"],
      ["forecast-matches-the-end-of-turn"],
    ]);
  });

  it("looks only at actions that end a turn", () => {
    const after = withFirstTribe(fed, { food: 0 });
    expect(idsOf(fed, after, { type: "take_card", by: 1, receivedAt: 0, card: 1 })).toEqual([]);
  });
});
