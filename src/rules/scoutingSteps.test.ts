import { describe, expect, it } from "vitest";
import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Seat } from "../shared/Seat";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameAction } from "./GameAction";
import type { GameState } from "./GameState";
import type { GivenMatch } from "./GivenMatch";
import { MOVES_PER_TURN } from "./MOVES_PER_TURN";
import { seatTribeOf } from "./seatTribeOf";
import { viewFor } from "./viewFor";

const SECOND = 1000;
const TURN_DEADLINE = 300 * SECOND;

const TRIBES: NonNullable<GivenMatch["tribes"]> = {
  1: { units: [{ at: "0,0" }, { at: "-1,0" }] },
  2: { units: [{ at: "5,0" }] },
  3: { units: [{ at: "7,0" }] },
};

function matchOf(given: GivenMatch = {}): GameState {
  return createStateFromGiven({
    players: 3,
    hexes: [
      { at: "0,0", hex: 2 },
      { at: "-1,0", hex: 16 },
      { at: "1,0", hex: 12, faceDown: true },
      { at: "1,-1", hex: 19, faceDown: true },
      { at: "-1,1", hex: 9, faceDown: true },
      { at: "5,0", hex: 4 },
      { at: "7,0", hex: 23 },
    ],
    tribes: TRIBES,
    ...given,
  });
}

function applied(state: GameState, action: GameAction): GameState {
  const result = apply(state, action);
  if (!result.ok) {
    throw new Error(result.error);
  }
  return result.value;
}

function reasonFor(state: GameState, intent: GameIntent, by: Seat = 1): ReasonCode | "accepted" {
  const result = apply(state, { ...intent, by, receivedAt: 0 });
  return result.ok ? "accepted" : result.error;
}

function starting(at: HexKey, unit: HexKey = "0,0"): GameIntent {
  return { type: "start_scouting", unit, at };
}

function halfway(state: GameState = matchOf()): GameState {
  return applied(state, { ...starting("1,0"), by: 1, receivedAt: 0 });
}

function lastStepAround(land: number, other: number, events: GivenMatch["events"] = []): unknown {
  const start = matchOf({
    hexes: [
      { at: "0,0", hex: 1 },
      { at: "1,0", hex: land, faceDown: true },
      { at: "1,-1", hex: other, faceDown: true },
    ],
    tribes: { 1: { units: [{ at: "0,0" }] } },
    events,
  });
  const second = { type: "uncover", at: "1,-1", by: 1, receivedAt: SECOND } as const;
  return viewFor(applied(halfway(start), second), 1, 1).own.scouting;
}

function withFirstTribe(change: Partial<GameState["tribes"][number]>): GameState {
  const state = matchOf();
  return {
    ...state,
    tribes: state.tribes.map((tribe) => (tribe.seat === 1 ? { ...tribe, ...change } : tribe)),
  };
}

function isFaceUpAt(state: GameState, at: HexKey): boolean | undefined {
  return state.hexes.find((hex) => hex.at === at)?.isFaceUp;
}

describe("starting a scouting", () => {
  it("is refused for a unit the player does not have and for a tapped unit", () => {
    const tapped = matchOf({ tribes: { ...TRIBES, 1: { units: [{ at: "0,0", isTapped: true }] } } });
    expect(reasonFor(matchOf(), starting("1,0", "5,0"))).toBe("no_such_unit");
    expect(reasonFor(tapped, starting("1,0"))).toBe("unit_tapped");
  });

  it("is refused for a hex that is face up, off the island or not next to the unit", () => {
    expect(reasonFor(matchOf(), starting("-1,0"))).toBe("not_face_down");
    expect(reasonFor(matchOf(), starting("0,-1"))).toBe("not_face_down");
    expect(reasonFor(matchOf(), starting("1,0", "-1,0"))).toBe("not_neighbouring");
  });

  it("is refused for a unit without a move left and a tribe without Influence", () => {
    const moved = withFirstTribe({
      units: seatTribeOf(matchOf(), 1).units.map((unit) => ({
        ...unit,
        movesUsed: MOVES_PER_TURN[unit.kind],
      })),
    });
    expect(reasonFor(moved, starting("1,0"))).toBe("no_move_left");
    expect(reasonFor(withFirstTribe({ influence: 0 }), starting("1,0"))).toBe("cannot_pay");
  });

  it("gives the Scouting bonus of a tech with the first hex", () => {
    const cards = [{ card: 3, discovered: ["Migration"], mastered: [], chosen: {} }];
    const state = matchOf({ tribes: { ...TRIBES, 1: { units: [{ at: "0,0" }], cards } } });
    const plain = seatTribeOf(halfway(), 1).food;
    expect(seatTribeOf(halfway(state), 1).food).toBe(plain + 1);
  });
});

describe("a scouting under way", () => {
  it("keeps every other action of the player waiting", () => {
    const others: ReadonlyArray<GameIntent> = [
      starting("1,-1"),
      { type: "forage", at: "0,0" },
      { type: "clear_marks" },
      { type: "make_room" },
      { type: "lose_unit", at: "0,0" },
    ];
    expect(others.map((intent) => reasonFor(halfway(), intent))).toEqual(
      others.map(() => "choice_waiting"),
    );
  });

  it("cannot be taken further by another player", () => {
    const steps: ReadonlyArray<GameIntent> = [
      { type: "uncover", at: "1,-1" },
      { type: "finish_scouting" },
    ];
    expect(steps.map((step) => reasonFor(halfway(), step, 2))).toEqual([
      "not_your_turn",
      "not_your_turn",
    ]);
  });

  it("shows its steps only to the player who scouts and offers them no other tile", () => {
    const state = halfway();
    expect(viewFor(state, 1, 1).own).toMatchObject({
      scouting: { unit: "0,0", opened: ["1,0"], canUncover: ["1,-1", "-1,1"], canEnter: [] },
      tileChoices: { units: [], exhaust: [] },
    });
    expect(viewFor(state, 2, 1).own.scouting).toBeNull();
  });

  it("says at its last step why each hex that cannot be entered is closed", () => {
    expect(lastStepAround(81, 79)).toMatchObject({
      canEnter: [],
      cannotEnter: [
        { at: "1,0", why: "land" },
        { at: "1,-1", why: "land" },
      ],
    });
    expect(lastStepAround(12, 15, ["Meadows"])).toMatchObject({
      canEnter: [],
      cannotEnter: [
        { at: "1,0", why: "storm" },
        { at: "1,-1", why: "straight_crossing" },
      ],
    });
    expect(lastStepAround(12, 13)).toMatchObject({ canEnter: ["1,0", "1,-1"], cannotEnter: [] });
  });

  it("tells the player how many hexes a scouting opens, techs included", () => {
    const cards = [{ card: 6, discovered: ["Scouting"], mastered: [], chosen: {} }];
    const state = matchOf({ tribes: { ...TRIBES, 1: { units: [{ at: "0,0" }], cards } } });
    expect(viewFor(state, 1, 1).own.hexesPerScouting).toBe(3);
    expect(viewFor(state, 2, 1).own.hexesPerScouting).toBe(2);
  });

  it("goes on after the match was closed and continued", () => {
    const closed = applied(halfway(), { type: "close_match", by: 1, receivedAt: 5 * SECOND });
    const continued = applied(closed, { type: "continue_match", by: 1, receivedAt: 60 * SECOND });
    const second = { type: "uncover", at: "1,-1", by: 1, receivedAt: 61 * SECOND } as const;
    const last = { type: "finish_scouting", moveTo: "1,-1", by: 1, receivedAt: 62 * SECOND } as const;

    const finished = applied(applied(continued, second), last);

    expect(finished.scouting).toBeNull();
    expect(seatTribeOf(finished, 1).units.map(({ at }) => at)).toEqual(["1,-1", "-1,0"]);
  });

  it("ends when its player leaves the match and the next player can act", () => {
    const left = applied(halfway(), { type: "leave_match", by: 1, seats: [1], receivedAt: 0 });
    expect(left).toMatchObject({ turn: 2, scouting: null });
    expect(isFaceUpAt(left, "1,0")).toBe(true);
    expect(reasonFor(left, { type: "end_turn" }, 2)).toBe("accepted");
  });

  it("goes on when another player leaves the match", () => {
    const left = applied(halfway(), { type: "leave_match", by: 2, seats: [2], receivedAt: 0 });
    expect(reasonFor(left, { type: "uncover", at: "1,-1" })).toBe("accepted");
  });

  it("ends when the match ends because everyone else left", () => {
    const left = applied(halfway(), { type: "leave_match", by: 2, seats: [2, 3], receivedAt: 0 });
    expect(left).toMatchObject({ winners: [1], scouting: null });
  });

  it("ends when the turn runs out of time, with the opened hexes face up", () => {
    const opened = applied(halfway(), { type: "uncover", at: "1,-1", by: 1, receivedAt: 0 });
    const over = applied(opened, { type: "time_out", by: 1, receivedAt: TURN_DEADLINE });
    expect(over).toMatchObject({ turn: 2, scouting: null });
    expect(["1,0", "1,-1", "-1,1"].map((at) => over.hexes.find((hex) => hex.at === at)?.isFaceUp)).toEqual(
      [true, true, false],
    );
    expect(seatTribeOf(over, 1).units[0]?.at).toBe("0,0");
  });
});
