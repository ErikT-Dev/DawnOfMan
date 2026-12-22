import { describe, expect, it } from "vitest";
import type { Seat } from "../shared/Seat";
import { apply } from "./apply";
import { clockViewOf } from "./clockViewOf";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameAction } from "./GameAction";
import type { GameState } from "./GameState";

const SECOND = 1000;
const CHOICE_ASKED_AT = 10 * SECOND;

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

function ownChoiceWaiting(bankOfSecondSeatMs: number = 900_000): GameState {
  const state = createStateFromGiven({ round: 2, hexes: MAP, tribes: TRIBES });
  return {
    ...state,
    tribes: state.tribes.map((tribe) =>
      tribe.seat === 2 ? { ...tribe, timeBankMs: bankOfSecondSeatMs } : tribe,
    ),
    waitingChoice: { kind: "lose_unit", by: 1 },
    queuedChoices: [{ kind: "lose_unit", by: 2 }],
    choiceClockStartedAt: CHOICE_ASKED_AT,
    turnClock: { usedMs: CHOICE_ASKED_AT, runningSince: null },
  };
}

function accepted(state: GameState, action: GameAction): GameState {
  const result = apply(state, action);
  if (!result.ok) {
    throw new Error(`${action.type} was rejected with ${result.error}`);
  }
  return result.value;
}

function loseUnit(state: GameState, by: Seat, at: "0,0" | "-1,0" | "5,0" | "6,0", receivedAt: number): GameState {
  return accepted(state, { type: "lose_unit", by, at, receivedAt });
}

function bankOf(state: GameState, seat: Seat): number | undefined {
  return state.tribes.find((tribe) => tribe.seat === seat)?.timeBankMs;
}

function unitsOf(state: GameState, seat: Seat): ReadonlyArray<string> | undefined {
  return state.tribes.find((tribe) => tribe.seat === seat)?.units.map((unit) => unit.at);
}

describe("the clock of a choice outside the actions", () => {
  it("shows the choosing player's clock while the turn's clock stands still", () => {
    expect(clockViewOf(ownChoiceWaiting())).toEqual({
      kind: "choice",
      seat: 1,
      deadline: CHOICE_ASKED_AT + 30 * SECOND,
      freeTimeEndsAt: CHOICE_ASKED_AT + 5 * SECOND,
    });
  });

  it("refuses an answer at the choice's deadline as out of time", () => {
    const late = { type: "lose_unit", by: 1, at: "0,0", receivedAt: CHOICE_ASKED_AT + 30 * SECOND } as const;
    expect(apply(ownChoiceWaiting(), late)).toEqual({ ok: false, error: "out_of_time" });
  });

  it("ends the choice after its free time and what is left of the time bank when that comes first", () => {
    const answered = loseUnit(ownChoiceWaiting(10 * SECOND), 1, "0,0", 12 * SECOND);
    expect(clockViewOf(answered)).toMatchObject({ kind: "choice", seat: 2, deadline: 27 * SECOND });
  });

  it("takes only the time after the 5 free seconds from the time bank", () => {
    const answered = loseUnit(ownChoiceWaiting(), 1, "0,0", CHOICE_ASKED_AT + 12 * SECOND);
    expect(bankOf(answered, 1)).toBe(893_000);
  });

  it("adds no unused free time of a choice to the time bank", () => {
    const state = ownChoiceWaiting();
    const lowBank = {
      ...state,
      tribes: state.tribes.map((tribe) => (tribe.seat === 1 ? { ...tribe, timeBankMs: 800_000 } : tribe)),
    };
    expect(bankOf(loseUnit(lowBank, 1, "0,0", CHOICE_ASKED_AT + 2 * SECOND), 1)).toBe(800_000);
  });

  it("gives the next waiting choice its own 30 seconds from the moment it is asked", () => {
    const answered = loseUnit(ownChoiceWaiting(), 1, "0,0", 20 * SECOND);
    expect(clockViewOf(answered)).toEqual({
      kind: "choice",
      seat: 2,
      deadline: 50 * SECOND,
      freeTimeEndsAt: 25 * SECOND,
    });
  });

  it("starts the turn's clock again where it stopped once no choice waits", () => {
    const first = loseUnit(ownChoiceWaiting(), 1, "0,0", 20 * SECOND);
    const second = loseUnit(first, 2, "5,0", 30 * SECOND);
    expect(clockViewOf(second)).toEqual({
      kind: "turn",
      seat: 1,
      deadline: 30 * SECOND + 206 * SECOND,
      freeTimeEndsAt: 30 * SECOND + 65 * SECOND,
    });
  });
});

describe("a choice that runs out of time", () => {
  it("is made at random from the units of the choosing tribe and asks the next choice at its deadline", () => {
    const deadline = CHOICE_ASKED_AT + 30 * SECOND;
    const timedOut = accepted(ownChoiceWaiting(), { type: "time_out", by: 1, receivedAt: deadline + 4 * SECOND });
    expect(unitsOf(timedOut, 1)).toHaveLength(1);
    expect(bankOf(timedOut, 1)).toBe(875_000);
    expect(clockViewOf(timedOut)).toMatchObject({ kind: "choice", seat: 2, deadline: deadline + 30 * SECOND });
  });

  it("repeats the same random choice from the same state and moves the seed on", () => {
    const state = ownChoiceWaiting();
    const timeOut = { type: "time_out", by: 1, receivedAt: 40 * SECOND } as const;
    const first = accepted(state, timeOut);
    expect(unitsOf(accepted(state, timeOut), 1)).toEqual(unitsOf(first, 1));
    expect(first.randomChoiceSeed).not.toBe(state.randomChoiceSeed);
  });

  it("lets the player whose turn it is go on with the turn after their own choice timed out", () => {
    const timedOut = accepted(ownChoiceWaiting(), { type: "time_out", by: 1, receivedAt: 40 * SECOND });
    const answered = loseUnit(timedOut, 2, "5,0", 45 * SECOND);
    expect(apply(answered, { type: "end_turn", by: 1, receivedAt: 46 * SECOND }).ok).toBe(true);
  });

});
