import { describe, expect, it } from "vitest";
import { apply } from "./apply";
import { clockViewOf } from "./clockViewOf";
import { createMatch } from "./createMatch";
import type { GameAction } from "./GameAction";
import type { GameState } from "./GameState";

const SECOND = 1000;
const STARTED_AT = 50 * SECOND;
const FREE_SECONDS_IN_ROUND_1 = 165;

function runningMatch(): GameState {
  return createMatch(2, 7, STARTED_AT).state;
}

function accepted(state: GameState, action: GameAction): GameState {
  const result = apply(state, action);
  if (!result.ok) {
    throw new Error(`${action.type} was rejected with ${result.error}`);
  }
  return result.value;
}

function closedAfter(state: GameState, seconds: number): GameState {
  return accepted(state, {
    type: "close_match",
    by: state.turn,
    receivedAt: STARTED_AT + seconds * SECOND,
  });
}

describe("closing a match", () => {
  it("stops the turn's clock with the time used so far and changes nothing else", () => {
    const running = runningMatch();

    const closed = closedAfter(running, 20);

    expect(closed).toEqual({
      ...running,
      turnClock: { usedMs: 20 * SECOND, runningSince: null },
      closedAt: STARTED_AT + 20 * SECOND,
    });
    expect(clockViewOf(closed)).toBeNull();
  });

  it("takes the time after the free time from the time bank", () => {
    const running = runningMatch();

    const closed = closedAfter(running, FREE_SECONDS_IN_ROUND_1 + 30);

    expect(closed.tribes[0]?.timeBankMs).toBe((running.tribes[0]?.timeBankMs ?? 0) - 30 * SECOND);
  });

  it("keeps a waiting choice with the time used on it, charged after its 5 free seconds", () => {
    const choosing: GameState = {
      ...runningMatch(),
      waitingChoice: { kind: "lose_unit", by: 2 },
      choiceClockStartedAt: STARTED_AT,
      turnClock: { usedMs: 9 * SECOND, runningSince: null },
    };

    const closed = closedAfter(choosing, 7);

    expect(closed).toEqual({
      ...choosing,
      tribes: choosing.tribes.map((tribe) =>
        tribe.seat === 2 ? { ...tribe, timeBankMs: tribe.timeBankMs - 2 * SECOND } : tribe,
      ),
      choiceClockStartedAt: null,
      choiceClockUsedMs: 7 * SECOND,
      closedAt: STARTED_AT + 7 * SECOND,
    });
    expect(clockViewOf(closed)).toBeNull();
  });

  it("is refused once the match is over", () => {
    const over: GameState = { ...runningMatch(), winners: [1] };

    expect(apply(over, { type: "close_match", by: 1, receivedAt: STARTED_AT })).toEqual({
      ok: false,
      error: "game_over",
    });
  });

  it("happens only after every time-out that is due, and only once", () => {
    const running = runningMatch();
    const closed = closedAfter(running, 1);

    expect(() => closedAfter(running, 3600)).toThrow("time-outs that are due");
    expect(() => closedAfter(closed, 2)).toThrow("takes no close_match");
  });
});
