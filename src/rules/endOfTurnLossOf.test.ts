import { describe, expect, it } from "vitest";
import type { EndOfTurnLoss } from "../shared/EndOfTurnLoss";
import type { Seat } from "../shared/Seat";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameAction } from "./GameAction";
import type { GameState } from "./GameState";
import type { GivenMatch } from "./GivenMatch";
import type { GivenTribe } from "./GivenTribe";
import { sharedViewOf } from "./sharedViewOf";

const OTHER: GivenTribe = { units: [{ at: "5,0" }], food: 6 };

function matchOf(tribe: GivenTribe, given: GivenMatch = {}): GameState {
  return createStateFromGiven({
    hexes: [
      { at: "0,0", hex: 2 },
      { at: "-1,0", hex: 16 },
      { at: "1,0", hex: 12 },
      { at: "2,0", hex: 26 },
      { at: "0,1", hex: 5 },
      { at: "5,0", hex: 23 },
    ],
    events: ["Empty", "Empty", "Empty"],
    tribes: { 1: tribe, 2: OTHER },
    ...given,
  });
}

function lossOf(state: GameState, seat: Seat = 1): EndOfTurnLoss | null | undefined {
  return sharedViewOf(state).tribes.find((tribe) => tribe.seat === seat)?.endOfTurnLoss;
}

function accepted(state: GameState, action: GameAction): GameState {
  const result = apply(state, action);
  if (!result.ok) {
    throw new Error(`${action.type} was rejected with ${result.error}`);
  }
  return result.value;
}

function connectedLeader(health: number): GivenTribe {
  return {
    units: [
      { kind: "Leader", at: "0,0" },
      { kind: "Human", at: "1,0" },
    ],
    food: 0,
    health,
    cards: [{ card: 29, discovered: ["Medicine Man"], mastered: [], chosen: {} }],
  };
}

describe("the forecast of the end of the turn", () => {
  it("counts the steps still to come while a tribe chooses the unit it loses in them", () => {
    const state = matchOf({
      units: [{ at: "0,0" }, { at: "-1,0" }, { at: "0,1" }],
      food: 6,
      health: 1,
    });
    const starving = matchOf({ units: [{ at: "0,0" }, { at: "-1,0" }], food: 1, health: 3 });
    const waiting: GameState = {
      ...state,
      waitingChoice: { kind: "lose_unit", by: 1 },
      endOfTurnStepsLeft: ["feeding", "events", "unspent_influence"],
    };
    expect(lossOf(waiting)).toEqual({ food: 4, health: 0, willLoseUnit: false });

    const afterFeeding = accepted(starving, { type: "end_turn", by: 1, receivedAt: 0 });
    expect(afterFeeding.waitingChoice).toEqual({ kind: "lose_unit", by: 1 });
    expect(lossOf(afterFeeding)).toEqual({ food: 0, health: 0, willLoseUnit: false });
  });

  it("loses two units when Health reaches 0 twice, and says so once", () => {
    const state = matchOf(
      {
        units: [{ at: "1,0" }, { at: "2,0" }, { at: "0,0" }, { at: "-1,0" }],
        food: 0,
        health: 1,
      },
      { events: ["Meadows", "Empty", "Empty"] },
    );
    expect(lossOf(state)).toEqual({ food: 0, health: 1, willLoseUnit: true });
  });

  it("shows none for any tribe once the match is over", () => {
    const over = { ...matchOf({ units: [{ at: "0,0" }] }), winners: [1] as const };
    expect([lossOf(over), lossOf(over, 2)]).toEqual([null, null]);
  });

  it("lets Health that comes in before upkeep pay first, and only in the tribe's own turn", () => {
    const own = matchOf(connectedLeader(7));
    const inOthersTurn = matchOf(connectedLeader(7), { turn: 2 });
    expect([lossOf(own), lossOf(inOthersTurn)]).toEqual([
      { food: 0, health: 4, willLoseUnit: false },
      { food: 0, health: 5, willLoseUnit: false },
    ]);
  });
});
