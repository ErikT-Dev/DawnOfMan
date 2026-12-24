import { describe, expect, it } from "vitest";
import type { Seat } from "../shared/Seat";
import { liveTimeBankMsOf } from "../shared/liveTimeBankMsOf";
import { apply } from "./apply";
import { clockViewOf } from "./clockViewOf";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameAction } from "./GameAction";
import type { GameState } from "./GameState";

const SECOND = 1000;
const CLOSED_AT = 1000 * SECOND;
const CONTINUED_AT = 90_000 * SECOND;
const TURN_LIMIT_IN_ROUND_3 = 223;

const MAP = [
  { at: "0,0", hex: 2 },
  { at: "1,0", hex: 12 },
  { at: "-1,0", hex: 16 },
  { at: "5,0", hex: 23 },
  { at: "6,0", hex: 4 },
] as const;

const TRIBES = {
  1: { units: [{ at: "0,0" }, { at: "-1,0" }] },
  2: { units: [{ at: "5,0" }, { at: "6,0" }] },
} as const;

type Closed = {
  readonly round?: number;
  readonly usedSeconds: number;
  readonly bankSeconds?: number;
};

function accepted(state: GameState, action: GameAction): GameState {
  const result = apply(state, action);
  if (!result.ok) {
    throw new Error(`${action.type} was rejected with ${result.error}`);
  }
  return result.value;
}

function withBanks(state: GameState, seconds: number): GameState {
  const tribes = state.tribes.map((tribe) => ({ ...tribe, timeBankMs: seconds * SECOND }));
  return { ...state, tribes };
}

function closedAt(state: GameState, at: number): GameState {
  return accepted(state, { type: "close_match", by: state.turn, receivedAt: at });
}

function continuedAt(state: GameState, at: number): GameState {
  return accepted(state, { type: "continue_match", by: state.turn, receivedAt: at });
}

function closedInTurn({ round = 3, usedSeconds, bankSeconds = 800 }: Closed): GameState {
  const running = withBanks(createStateFromGiven({ round, hexes: MAP, tribes: TRIBES }), bankSeconds);
  const runningSince = CLOSED_AT - usedSeconds * SECOND;
  return closedAt({ ...running, turnClock: { usedMs: 0, runningSince } }, CLOSED_AT);
}

function closedInChoice(usedSeconds: number, bankSeconds = 600): GameState {
  const state = withBanks(
    createStateFromGiven({ round: 3, hexes: MAP, tribes: TRIBES }),
    bankSeconds,
  );
  const choosing: GameState = {
    ...state,
    waitingChoice: { kind: "lose_unit", by: 2 },
    choiceClockStartedAt: CLOSED_AT - usedSeconds * SECOND,
    turnClock: { usedMs: 20 * SECOND, runningSince: null },
  };
  return closedAt(choosing, CLOSED_AT);
}

function after(seconds: number): number {
  return CONTINUED_AT + seconds * SECOND;
}

function liveBankOf(state: GameState, seat: Seat, now: number): number {
  const tribe = state.tribes.find((candidate) => candidate.seat === seat);
  if (tribe === undefined) {
    throw new Error(`seat ${String(seat)} does not play`);
  }
  return liveTimeBankMsOf(tribe, clockViewOf(state), now) / SECOND;
}

describe("a continued turn", () => {
  it("changes nothing but the clock", () => {
    const closed = closedInTurn({ usedSeconds: 30 });

    expect(continuedAt(closed, CONTINUED_AT)).toEqual({
      ...closed,
      closedAt: null,
      turnClock: { usedMs: 30 * SECOND, runningSince: CONTINUED_AT },
      turnFreeAgainMs: 75 * SECOND,
    });
  });

  it("gives 75 seconds of free time again before the time bank and the time limit go on", () => {
    const continued = continuedAt(closedInTurn({ usedSeconds: 100 }), CONTINUED_AT);

    expect(clockViewOf(continued)).toEqual({
      kind: "turn",
      seat: 1,
      deadline: after(75 + TURN_LIMIT_IN_ROUND_3 - 100),
      freeTimeEndsAt: after(75),
    });
    expect(liveBankOf(continued, 1, after(75))).toBe(775);
    expect(liveBankOf(continued, 1, after(85))).toBe(765);
  });

  it("adds the free time that was left when the match closed", () => {
    const continued = continuedAt(closedInTurn({ usedSeconds: 30 }), CONTINUED_AT);

    expect(clockViewOf(continued)).toMatchObject({ freeTimeEndsAt: after(75 + 45) });
  });

  it("gives 165 seconds in round 1", () => {
    const continued = continuedAt(closedInTurn({ round: 1, usedSeconds: 200 }), CONTINUED_AT);

    expect(clockViewOf(continued)).toMatchObject({ freeTimeEndsAt: after(165) });
  });

  it("gives its free time in the scale of the match's clocks", () => {
    const closed = { ...closedInTurn({ usedSeconds: 0 }), clockScale: 0.1 };

    expect(continuedAt(closed, CONTINUED_AT).turnFreeAgainMs).toBe(7.5 * SECOND);
  });

  it("ends at the end of its free time when the time bank is empty", () => {
    const continued = continuedAt(
      closedInTurn({ usedSeconds: 75, bankSeconds: 0 }),
      CONTINUED_AT,
    );
    const endTurn = { type: "end_turn", by: 1 } as const;

    expect(apply(continued, { ...endTurn, receivedAt: after(75) - 1 }).ok).toBe(true);
    expect(apply(continued, { ...endTurn, receivedAt: after(75) })).toEqual({
      ok: false,
      error: "out_of_time",
    });
  });

  it("adds only what was left of the first free time to the time bank when it ends", () => {
    const early = continuedAt(closedInTurn({ usedSeconds: 30 }), CONTINUED_AT);
    const late = continuedAt(closedInTurn({ usedSeconds: 100 }), CONTINUED_AT);
    const endTurn = { type: "end_turn", by: 1, receivedAt: after(10) } as const;

    const ended = accepted(early, endTurn);

    expect(ended.tribes[0]?.timeBankMs).toBe(845 * SECOND);
    expect(accepted(late, endTurn).tribes[0]?.timeBankMs).toBe(775 * SECOND);
    expect(ended).toMatchObject({
      turnFreeAgainMs: 0,
      turnClock: { usedMs: 0, runningSince: after(10) },
    });
  });

  it("gets its free time in full again when it closes during it, and loses none of its time", () => {
    const closed = closedInTurn({ usedSeconds: 100 });
    const closedAgain = closedAt(continuedAt(closed, CONTINUED_AT), after(40));

    expect(closedAgain.turnClock).toEqual(closed.turnClock);
    expect(closedAgain.tribes).toEqual(closed.tribes);
    const continued = continuedAt(closedAgain, after(500));
    expect(clockViewOf(continued)).toMatchObject({ freeTimeEndsAt: after(500 + 75) });
  });

  it("keeps the rest of its free time while another player's choice waits", () => {
    const continued = continuedAt(closedInTurn({ usedSeconds: 100 }), CONTINUED_AT);
    const paused: GameState = {
      ...continued,
      turnClock: { usedMs: 100 * SECOND, runningSince: null },
      turnFreeAgainMs: 65 * SECOND,
      waitingChoice: { kind: "lose_unit", by: 2 },
      choiceClockStartedAt: after(10),
    };

    const answered = accepted(paused, {
      type: "lose_unit",
      by: 2,
      at: "5,0",
      receivedAt: after(13),
    });

    expect(clockViewOf(answered)).toMatchObject({ kind: "turn", freeTimeEndsAt: after(13 + 65) });
  });
});

describe("a continued choice", () => {
  it("gives 5 seconds of free time again, then goes on where it stopped", () => {
    const continued = continuedAt(closedInChoice(12), CONTINUED_AT);

    expect(clockViewOf(continued)).toEqual({
      kind: "choice",
      seat: 2,
      deadline: after(5 + 18),
      freeTimeEndsAt: after(5),
    });
    expect(liveBankOf(continued, 2, after(5))).toBe(593);
    expect(continued.turnClock.runningSince).toBeNull();
  });

  it("takes only the time after both free times from the time bank", () => {
    const continued = continuedAt(closedInChoice(0), CONTINUED_AT);
    const loseUnit = { type: "lose_unit", by: 2, at: "5,0" } as const;

    const answered = accepted(continued, { ...loseUnit, receivedAt: after(12) });
    const early = accepted(continued, { ...loseUnit, receivedAt: after(4) });

    expect(liveBankOf(continued, 2, after(12))).toBe(598);
    expect(answered.tribes[1]?.timeBankMs).toBe(598 * SECOND);
    expect(early.tribes[1]?.timeBankMs).toBe(600 * SECOND);
    expect(answered).toMatchObject({ choiceClockStartedAt: null, choiceClockUsedMs: 0 });
  });

  it("takes no time twice from the time bank", () => {
    const continued = continuedAt(closedInChoice(12), CONTINUED_AT);

    const answered = accepted(continued, {
      type: "lose_unit",
      by: 2,
      at: "5,0",
      receivedAt: after(9),
    });

    expect(answered.tribes[1]?.timeBankMs).toBe(589 * SECOND);
  });

  it("ends when the time bank that was left is empty", () => {
    const continued = continuedAt(closedInChoice(12, 10), CONTINUED_AT);

    expect(clockViewOf(continued)).toMatchObject({ deadline: after(5 + 3) });
    const timedOut = accepted(continued, { type: "time_out", by: 2, receivedAt: after(8) });
    expect(timedOut.tribes[1]).toMatchObject({ timeBankMs: 0, units: [expect.anything()] });
  });

  it("gets its 5 seconds in full again when it closes during them", () => {
    const closed = closedInChoice(12);
    const closedAgain = closedAt(continuedAt(closed, CONTINUED_AT), after(3));

    expect(closedAgain).toEqual({ ...closed, closedAt: after(3) });
  });

  it("gives the next choice its own 30 seconds", () => {
    const closed: GameState = {
      ...closedInChoice(12),
      queuedChoices: [{ kind: "lose_unit", by: 1 }],
    };

    const answered = accepted(continuedAt(closed, CONTINUED_AT), {
      type: "lose_unit",
      by: 2,
      at: "5,0",
      receivedAt: after(6),
    });

    expect(clockViewOf(answered)).toEqual({
      kind: "choice",
      seat: 1,
      deadline: after(36),
      freeTimeEndsAt: after(11),
    });
  });
});

describe("continuing", () => {
  it("is only for a match that is closed and not over", () => {
    const closed = closedInTurn({ usedSeconds: 1 });
    const running = continuedAt(closed, CONTINUED_AT);
    const continueMatch = { type: "continue_match", by: 1, receivedAt: after(1) } as const;

    expect(() => apply(running, continueMatch)).toThrow("only a closed match");
    expect(apply({ ...running, winners: [1] }, continueMatch)).toEqual({
      ok: false,
      error: "game_over",
    });
  });
});
