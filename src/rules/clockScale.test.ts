import { describe, expect, it } from "vitest";
import type { Seat } from "../shared/Seat";
import { apply } from "./apply";
import { clockViewOf } from "./clockViewOf";
import { createMatch } from "./createMatch";
import type { GameAction } from "./GameAction";
import type { GameState } from "./GameState";

const STARTED_AT = 1_000_000;
const SCALE = 0.05;
const SCALED_BANK_MS = 45_000;
const SCALED_FIRST_TURN_MS = 15_000;
const SCALED_FIRST_FREE_MS = 8_250;

function scaledMatch(): GameState {
  return createMatch(2, 3, STARTED_AT, SCALE).state;
}

function accepted(state: GameState, action: GameAction): GameState {
  const result = apply(state, action);
  if (!result.ok) {
    throw new Error(`${action.type} was rejected with ${result.error}`);
  }
  return result.value;
}

function bankOf(state: GameState, seat: Seat): number | undefined {
  return state.tribes.find((tribe) => tribe.seat === seat)?.timeBankMs;
}

describe("a match started with a shortened clock", () => {
  it("keeps the scale and starts every bank at the scaled 15 minutes", () => {
    const state = scaledMatch();
    expect(state.clockScale).toBe(SCALE);
    expect(state.tribes.map((tribe) => tribe.timeBankMs)).toEqual([SCALED_BANK_MS, SCALED_BANK_MS]);
  });

  it("scales the first turn's time limit and free time", () => {
    expect(clockViewOf(scaledMatch())).toEqual({
      kind: "turn",
      seat: 1,
      deadline: STARTED_AT + SCALED_FIRST_TURN_MS,
      freeTimeEndsAt: STARTED_AT + SCALED_FIRST_FREE_MS,
    });
  });

  it("ends a turn left alone at the scaled deadline and takes the bank used off", () => {
    const deadline = STARTED_AT + SCALED_FIRST_TURN_MS;
    const timedOut = accepted(scaledMatch(), { type: "time_out", by: 1, receivedAt: deadline });
    expect(timedOut.turn).toBe(2);
    expect(bankOf(timedOut, 1)).toBe(SCALED_BANK_MS - (SCALED_FIRST_TURN_MS - SCALED_FIRST_FREE_MS));
    expect(clockViewOf(timedOut)?.deadline).toBe(deadline + SCALED_FIRST_TURN_MS);
  });

  it("returns unused free time only up to the scaled bank", () => {
    const ended = accepted(scaledMatch(), { type: "end_turn", by: 1, receivedAt: STARTED_AT + 1 });
    expect(bankOf(ended, 1)).toBe(SCALED_BANK_MS);
  });

  it("keeps the real clock when no scale is given", () => {
    const state = createMatch(2, 3, STARTED_AT).state;
    expect(state.clockScale).toBe(1);
    expect(clockViewOf(state)?.deadline).toBe(STARTED_AT + 300_000);
  });
});
