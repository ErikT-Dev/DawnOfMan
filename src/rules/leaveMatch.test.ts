import { describe, expect, it } from "vitest";
import type { Seat } from "../shared/Seat";
import { apply } from "./apply";
import { clockViewOf } from "./clockViewOf";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameAction } from "./GameAction";
import type { GameState } from "./GameState";
import type { GivenHex } from "./GivenHex";
import type { GivenMatch } from "./GivenMatch";
import { seatTribeOf } from "./seatTribeOf";
import { sharedViewOf } from "./sharedViewOf";
import { viewFor } from "./viewFor";

const SECOND = 1000;

const MAP: ReadonlyArray<GivenHex> = [
  { at: "-1,0", hex: 16 },
  { at: "0,0", hex: 2 },
  { at: "1,0", hex: 12 },
  { at: "2,0", hex: 7 },
  { at: "2,-1", hex: 9 },
  { at: "3,-2", hex: 23 },
  { at: "1,-1", hex: 19 },
  { at: "0,1", hex: 3 },
  { at: "1,1", hex: 5 },
  { at: "6,0", hex: 20 },
  { at: "7,0", hex: 26, exhaustedBy: 2 },
  { at: "8,0", hex: 61 },
];

const TRIBES: NonNullable<GivenMatch["tribes"]> = {
  1: {
    units: [{ kind: "Warrior", at: "0,0" }, { at: "-1,0" }],
    strength: 2,
    resources: { Opportunity: 1, Skill: 1, Morale: 1 },
  },
  2: { units: [{ at: "1,0" }, { at: "6,0" }], strength: 3, victoryPoints: 9 },
  3: { units: [{ at: "8,0" }], victoryPoints: 1 },
};

function matchOf(given: GivenMatch = {}): GameState {
  return createStateFromGiven({ players: 3, hexes: MAP, tribes: TRIBES, ...given });
}

function applied(state: GameState, action: GameAction): GameState {
  const result = apply(state, action);
  if (!result.ok) {
    throw new Error(result.error);
  }
  return result.value;
}

function leaving(state: GameState, seats: readonly [Seat, ...ReadonlyArray<Seat>], receivedAt = 0): GameState {
  return applied(state, { type: "leave_match", by: seats[0], seats, receivedAt });
}

function closed(state: GameState, receivedAt = 0): GameState {
  return applied(state, { type: "close_match", by: state.turn, receivedAt });
}

function awaitingEscape(): GameState {
  return applied(matchOf(), { type: "attack", by: 1, receivedAt: 0, from: "0,0", to: "1,0" });
}

describe("a tribe that leaves", () => {
  it("takes its pieces off the map and its held, then complete cards to the discards", () => {
    const state = matchOf({
      cardRow: [2, 3, 4],
      tribes: {
        ...TRIBES,
        2: {
          ...TRIBES[2],
          settlements: [{ level: "settlement", at: "1,1" }],
          domesticated: [{ kind: "animals", at: "0,1" }],
          cards: [{ card: 5, discovered: [], mastered: [], chosen: {} }],
          complete: [1],
        },
      },
    });

    const left = leaving(state, [2]);

    expect(seatTribeOf(left, 2)).toMatchObject({
      units: [],
      settlements: [],
      cards: [],
      complete: [],
      domesticated: [{ kind: "animals", at: "0,1" }],
      exhaustionCounters: 2,
      victoryPoints: 9,
    });
    expect(left.discards).toEqual([...state.discards, 5, 1]);
    expect(left.hexes).toEqual(state.hexes);
    expect(left).toMatchObject({ turn: 1, round: 1, winners: null });
    expect(left.turnClock).toEqual(state.turnClock);
  });

  it("keeps its values of the moment before for the match record, in no view", () => {
    const state = matchOf({ round: 4 });

    const left = leaving(state, [2], 5 * SECOND);

    const before = seatTribeOf(state, 2);
    expect(seatTribeOf(left, 2).departure).toEqual({
      round: 4,
      leftAt: 5 * SECOND,
      units: before.units,
      settlements: [],
      influenceCount: before.influenceCount,
      strength: 3,
      age: 0,
      completeCards: 0,
    });
    expect(JSON.stringify(viewFor(left, 1, 0))).not.toContain("departure");
  });

  it("shows as left in every view and never as away", () => {
    const left = leaving(matchOf(), [2]);

    const { tribes } = sharedViewOf(left, [2, 3]);

    expect(tribes.map(({ hasLeft, isAway }) => [hasLeft, isAway])).toEqual([
      [false, false],
      [true, false],
      [false, true],
    ]);
  });

  it("no longer keeps another tribe from being the strongest", () => {
    const state = matchOf({ turn: 3 });
    const withoutLeaving = applied(state, { type: "end_turn", by: 3, receivedAt: 0 });
    const afterLeaving = applied(leaving(state, [2]), { type: "end_turn", by: 3, receivedAt: 0 });

    expect(seatTribeOf(afterLeaving, 1).influenceCount).toBe(
      seatTribeOf(withoutLeaving, 1).influenceCount + 1,
    );
  });

  it("cannot leave twice, nor before the time-outs that are due", () => {
    const left = leaving(matchOf(), [2]);

    expect(() => leaving(left, [2])).toThrow("still in the match");
    expect(() => leaving(matchOf(), [2], 3600 * SECOND)).toThrow("time-outs that are due");
  });
});

describe("the turn of a player who leaves", () => {
  it("ends at once without its end-of-turn steps and starts the next player's clock", () => {
    const left = leaving(matchOf({ turn: 2 }), [2], 9 * SECOND);

    expect(left).toMatchObject({
      turn: 3,
      round: 1,
      turnClock: { usedMs: 0, runningSince: 9 * SECOND },
    });
    expect(seatTribeOf(left, 2).health).toBe(8);
  });

  it("starts the next round when the last player in the order leaves, skipping who left", () => {
    const left = leaving(leaving(matchOf({ players: 4, turn: 4 }), [1]), [4]);

    expect(left).toMatchObject({ turn: 2, round: 2, winners: null });
  });

  it("draws new events when that round is the first of a winter", () => {
    const state = matchOf({ round: 3, turn: 3 });
    const left = leaving(state, [3]);

    expect(left.round).toBe(4);
    expect(left.eventDiscards).toHaveLength(state.eventDiscards.length + 3);
  });

  it("is skipped from then on", () => {
    const next = applied(leaving(matchOf(), [2]), { type: "end_turn", by: 1, receivedAt: 0 });

    expect(next).toMatchObject({ turn: 3, round: 1 });
  });

  it("passes on while another player still chooses a unit to lose, whose clock goes on", () => {
    const state = matchOf({ round: 2, turn: 3, pending: { kind: "lose_unit", by: 2 } });
    const pooled = {
      ...state,
      tribes: state.tribes.map((tribe) =>
        tribe.seat === 1
          ? { ...tribe, resources: { ...tribe.resources, Idea: 0, Production: 6 } }
          : tribe,
      ),
    };

    const left = leaving(pooled, [3], 2 * SECOND);

    expect(left).toMatchObject({
      turn: 1,
      round: 3,
      waitingChoice: { kind: "lose_unit", by: 2 },
      queuedChoices: [{ kind: "make_room", by: 1 }],
      choiceClockStartedAt: 0,
      turnClock: { usedMs: 0, runningSince: null },
    });
    const chosen = applied(left, { type: "lose_unit", by: 2, at: "6,0", receivedAt: 3 * SECOND });
    expect(chosen).toMatchObject({
      waitingChoice: { kind: "make_room", by: 1 },
      turnClock: { usedMs: 0, runningSince: 3 * SECOND },
    });
  });
});

describe("the choices of a player who leaves", () => {
  it("are gone with a unit to lose, and the turn's clock goes on", () => {
    const left = leaving(matchOf({ pending: { kind: "lose_unit", by: 2 } }), [2], 2 * SECOND);

    expect(left).toMatchObject({
      turn: 1,
      waitingChoice: null,
      choiceClockStartedAt: null,
      turnClock: { runningSince: 2 * SECOND },
    });
  });

  it("skip the end-of-turn steps still to come when the unit was lost in them", () => {
    const state: GameState = {
      ...matchOf({ turn: 2, pending: { kind: "lose_unit", by: 2 } }),
      endOfTurnStepsLeft: ["events"],
    };

    expect(leaving(state, [2])).toMatchObject({
      turn: 3,
      waitingChoice: null,
      endOfTurnStepsLeft: null,
    });
  });

  it("let the attacked unit escape at random, so the attacker takes the hex", () => {
    const waiting = awaitingEscape();
    expect(waiting.waitingChoice).toMatchObject({ kind: "escape", by: 2 });

    const left = leaving(waiting, [2]);

    expect(seatTribeOf(left, 1).units[0]).toMatchObject({ kind: "Warrior", at: "1,0" });
    expect(left).toMatchObject({ waitingChoice: null, attackAwaitingEscape: null });
    expect(left.randomChoiceSeed).not.toBe(waiting.randomChoiceSeed);
  });
});

describe("an attack of a player who leaves", () => {
  it("is called off while the attacked unit still has to escape", () => {
    const left = leaving(awaitingEscape(), [1]);

    expect(seatTribeOf(left, 2).units.map(({ at }) => at)).toEqual(["1,0", "6,0"]);
    expect(left).toMatchObject({
      turn: 2,
      waitingChoice: null,
      attackAwaitingEscape: null,
      winners: null,
    });
  });

  it("still costs the attacked tribe a unit when its Health reached 0", () => {
    const waiting = awaitingEscape();
    const awaiting = waiting.attackAwaitingEscape;
    if (awaiting === null) {
      throw new Error("the attack does not wait for an escape");
    }
    const left = leaving(
      { ...waiting, attackAwaitingEscape: { ...awaiting, isUnitLossDue: true } },
      [1],
      SECOND,
    );

    expect(left).toMatchObject({
      turn: 2,
      waitingChoice: { kind: "lose_unit", by: 2 },
      choiceClockStartedAt: SECOND,
    });
  });
});

describe("the end of a match by leaving", () => {
  it("makes the last player left the winner, whatever the points", () => {
    const over = leaving(leaving(matchOf(), [2]), [1], SECOND);

    expect(over).toMatchObject({ winners: [3], turnClock: { runningSince: null } });
    expect(clockViewOf(over)).toBeNull();
  });

  it("has no winner when the last players leave together", () => {
    expect(leaving(matchOf(), [1, 2, 3]).winners).toEqual([]);
  });

  it("leaves nothing waiting, also in a closed match", () => {
    const over = leaving(closed(awaitingEscape()), [2, 3]);

    expect(over).toMatchObject({
      winners: [1],
      closedAt: null,
      waitingChoice: null,
      attackAwaitingEscape: null,
    });
  });

  it("never makes a player who left the winner at the end of the last round", () => {
    const state = matchOf({ round: 30, turn: 3, deckInPlay: 6, decks: { 6: [] } });

    const over = applied(leaving(state, [2]), { type: "end_turn", by: 3, receivedAt: 0 });

    expect(over.winners).not.toBeNull();
    expect(over.winners).not.toContain(2);
  });

  it("comes at once when the last player of the last round leaves", () => {
    const state = matchOf({ round: 30, turn: 3, deckInPlay: 6, decks: { 6: [] } });

    expect(leaving(state, [3])).toMatchObject({ winners: [2], round: 30 });
  });
});

describe("leaving a closed match", () => {
  it("keeps it closed with its clock standing", () => {
    const state = closed(matchOf(), 20 * SECOND);

    const left = leaving(state, [2], 900 * SECOND);

    expect(left).toMatchObject({
      turn: 1,
      closedAt: 20 * SECOND,
      turnClock: { usedMs: 20 * SECOND, runningSince: null },
    });
    expect(clockViewOf(left)).toBeNull();
  });

  it("hands the turn on without starting a clock until the match continues", () => {
    const left = leaving(closed(matchOf(), 20 * SECOND), [1], 900 * SECOND);
    expect(left).toMatchObject({ turn: 2, turnClock: { usedMs: 0, runningSince: null } });

    const continued = applied(left, { type: "continue_match", by: 2, receivedAt: 1000 * SECOND });
    expect(continued.turnClock).toEqual({ usedMs: 0, runningSince: 1000 * SECOND });
  });

  it("lets the next choice wait without a clock", () => {
    const state = matchOf({ pending: { kind: "lose_unit", by: 2 } });
    const left = leaving(
      closed({ ...state, queuedChoices: [{ kind: "lose_unit", by: 1 }] }, 9 * SECOND),
      [2],
      900 * SECOND,
    );

    expect(left).toMatchObject({
      waitingChoice: { kind: "lose_unit", by: 1 },
      choiceClockStartedAt: null,
      choiceClockUsedMs: 0,
    });
  });
});
