import { describe, expect, it } from "vitest";
import type { Seat } from "../shared/Seat";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameAction } from "./GameAction";
import type { GameState } from "./GameState";
import { TIME_BANK_START_MS } from "./TIME_BANK_START_MS";

const MAP = [
  { at: "0,0", hex: 2 },
  { at: "1,0", hex: 12 },
  { at: "2,0", hex: 7 },
  { at: "-1,0", hex: 16 },
  { at: "3,0", hex: 4 },
  { at: "4,0", hex: 23 },
] as const;

const TRIBES = {
  1: { units: [{ at: "0,0" }, { at: "-1,0" }] },
  2: { units: [{ at: "3,0" }, { at: "4,0" }] },
} as const;

const SECOND = 1000;

function stateAt(round: number, bankMs: number = TIME_BANK_START_MS): GameState {
  const state = createStateFromGiven({ round, hexes: MAP, tribes: TRIBES });
  return {
    ...state,
    tribes: state.tribes.map((tribe) => (tribe.seat === 1 ? { ...tribe, timeBankMs: bankMs } : tribe)),
  };
}

function accepted(state: GameState, action: GameAction): GameState {
  const result = apply(state, action);
  if (!result.ok) {
    throw new Error(`${action.type} was rejected with ${result.error}`);
  }
  return result.value;
}

function endTurnAt(state: GameState, receivedAt: number, by: Seat = state.turn): ReturnType<typeof apply> {
  return apply(state, { type: "end_turn", by, receivedAt });
}

function timedOut(state: GameState, receivedAt: number): GameState {
  return accepted(state, { type: "time_out", by: state.turn, receivedAt });
}

function bankOf(state: GameState, seat: Seat): number | undefined {
  return state.tribes.find((tribe) => tribe.seat === seat)?.timeBankMs;
}

function withoutBanks(state: GameState): GameState["tribes"] {
  return state.tribes.map((tribe) => ({ ...tribe, timeBankMs: 0 }));
}

describe("the time limit of a turn", () => {
  it("gives every player a time bank of 15 minutes at the start", () => {
    expect(createStateFromGiven({ tribes: TRIBES }).tribes.map((tribe) => tribe.timeBankMs)).toEqual([
      900_000, 900_000,
    ]);
  });

  it.each([
    { round: 1, limit: 300 },
    { round: 2, limit: 216 },
    { round: 5, limit: 235 },
    { round: 10, limit: 267 },
    { round: 15, limit: 298 },
    { round: 20, limit: 330 },
    { round: 31, limit: 330 },
  ])("accepts an action just before the limit of $limit seconds in round $round and refuses one at it", ({ round, limit }) => {
    const state = stateAt(round);
    expect(endTurnAt(state, limit * SECOND - 1).ok).toBe(true);
    expect(endTurnAt(state, limit * SECOND)).toEqual({ ok: false, error: "out_of_time" });
  });

  it("gives a player with an empty time bank only the free time", () => {
    const state = stateAt(2, 0);
    expect(endTurnAt(state, 75 * SECOND - 1).ok).toBe(true);
    expect(endTurnAt(state, 75 * SECOND)).toEqual({ ok: false, error: "out_of_time" });
  });

  it("ends the turn at the free time plus what is left of the time bank when that comes first", () => {
    const state = stateAt(2, 100 * SECOND);
    expect(endTurnAt(state, 175 * SECOND - 1).ok).toBe(true);
    expect(endTurnAt(state, 175 * SECOND)).toEqual({ ok: false, error: "out_of_time" });
  });
});

describe("the time bank at the end of a turn", () => {
  it("takes from the time bank only the time used after the free time", () => {
    const ended = accepted(stateAt(2), { type: "end_turn", by: 1, receivedAt: 100 * SECOND });
    expect(bankOf(ended, 1)).toBe(875_000);
  });

  it("counts 165 seconds of free time in round 1", () => {
    const ended = accepted(stateAt(1), { type: "end_turn", by: 1, receivedAt: 200 * SECOND });
    expect(bankOf(ended, 1)).toBe(865_000);
  });

  it("adds the free time not used to the time bank", () => {
    const ended = accepted(stateAt(2, 800 * SECOND), { type: "end_turn", by: 1, receivedAt: 30 * SECOND });
    expect(bankOf(ended, 1)).toBe(845_000);
  });

  it("adds the free time not used only up to the starting 15 minutes", () => {
    const ended = accepted(stateAt(2, 890 * SECOND), { type: "end_turn", by: 1, receivedAt: 30 * SECOND });
    expect(bankOf(ended, 1)).toBe(TIME_BANK_START_MS);
  });

  it("leaves the other players' time banks as they are", () => {
    const ended = accepted(stateAt(2), { type: "end_turn", by: 1, receivedAt: 100 * SECOND });
    expect(bankOf(ended, 2)).toBe(TIME_BANK_START_MS);
  });

  it("starts the next player's turn when the turn before it ends", () => {
    const ended = accepted(stateAt(2), { type: "end_turn", by: 1, receivedAt: 50 * SECOND });
    expect(endTurnAt(ended, 50 * SECOND + 216 * SECOND - 1).ok).toBe(true);
    expect(endTurnAt(ended, 50 * SECOND + 216 * SECOND)).toEqual({ ok: false, error: "out_of_time" });
  });
});

describe("a turn that runs out of time", () => {
  it("ends the turn as if the player had ended it, and the actions taken stand", () => {
    const moved = accepted(stateAt(2), { type: "move", by: 1, receivedAt: 10 * SECOND, from: "0,0", to: "1,0" });
    const after = timedOut(moved, 216 * SECOND);
    const ended = accepted(moved, { type: "end_turn", by: 1, receivedAt: 216 * SECOND - 1 });
    expect(after.turn).toBe(2);
    expect(withoutBanks(after)).toEqual(withoutBanks(ended));
    expect(after.tribes[0]?.units.map((unit) => unit.at)).toContain("1,0");
  });

  it("uses the time bank up to the time limit", () => {
    expect(bankOf(timedOut(stateAt(2), 216 * SECOND), 1)).toBe(759_000);
  });

  it("empties the time bank when the free time and the bank end before the limit", () => {
    expect(bankOf(timedOut(stateAt(2, 100 * SECOND), 175 * SECOND), 1)).toBe(0);
  });

  it("takes effect at the deadline however late it is made", () => {
    const late = timedOut(stateAt(2, 100 * SECOND), 400 * SECOND);
    expect(bankOf(late, 1)).toBe(0);
    expect(endTurnAt(late, 175 * SECOND + 216 * SECOND - 1).ok).toBe(true);
    expect(endTurnAt(late, 175 * SECOND + 216 * SECOND)).toEqual({ ok: false, error: "out_of_time" });
  });

  it("refuses the timed-out player's messages as out of time until their next turn starts", () => {
    const after = timedOut(stateAt(2), 216 * SECOND);
    expect(endTurnAt(after, 217 * SECOND, 1)).toEqual({ ok: false, error: "out_of_time" });
    const nextTurn = accepted(after, { type: "end_turn", by: 2, receivedAt: 220 * SECOND });
    expect(nextTurn.turn).toBe(1);
    expect(endTurnAt(nextTurn, 230 * SECOND, 1).ok).toBe(true);
  });

  it("leaves the state unchanged when an action arrives out of time", () => {
    const state = stateAt(2);
    const before = structuredClone(state);
    endTurnAt(state, 216 * SECOND);
    expect(state).toEqual(before);
  });

  it("cannot be made before the deadline", () => {
    expect(() => timedOut(stateAt(2), 216 * SECOND - 1)).toThrow();
  });
});
