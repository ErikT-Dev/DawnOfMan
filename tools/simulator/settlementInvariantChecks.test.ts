import { describe, expect, it } from "vitest";
import { apply } from "../../src/rules/apply.ts";
import { createMatch } from "../../src/rules/createMatch.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import { withPiecesNumbered } from "../../src/rules/withPiecesNumbered.ts";
import type { Settlement } from "../../src/shared/Settlement.ts";
import type { Seat } from "../../src/shared/Seat.ts";
import { findScoringProblems } from "./findScoringProblems.ts";
import { findSettlementProblems } from "./findSettlementProblems.ts";
import { findStateProblems } from "./findStateProblems.ts";

const STATE = createMatch(2, 1, 0).state;
const SECOND_SEAT: Seat = 2;
const FOOD_HEXES = STATE.hexes.filter((hex) => hex.forage === "Food").map((hex) => hex.at);
const OTHER_HEX = STATE.hexes.find((hex) => hex.forage !== "Food")?.at ?? "0,0";
const [FIRST_FOOD = "0,0", SECOND_FOOD = "0,0"] = FOOD_HEXES;

function withSettlements(settlements: ReadonlyArray<Settlement>): GameState {
  return {
    ...STATE,
    tribes: STATE.tribes.map((tribe, index) =>
      index === 0 ? { ...tribe, ...withPiecesNumbered(tribe.units, settlements) } : tribe,
    ),
  };
}

function idsOf(state: GameState): ReadonlyArray<string> {
  return findStateProblems(state).map(({ id }) => id);
}

function lastRoundOf(state: GameState, isDeckEmpty: boolean): GameState {
  const lastAge = state.decks.length - 1;
  return {
    ...state,
    turn: state.tribes.at(-1)?.seat ?? state.turn,
    deckInPlay: lastAge,
    decks: state.decks.map((deck, age) => (age === lastAge && isDeckEmpty ? [] : deck)),
  };
}

function scoringIdsOf(
  before: GameState,
  after: GameState,
  accepted: "master" | "undo" = "master",
): ReadonlyArray<string> {
  return findScoringProblems(before, after, accepted).map(({ id }) => id);
}

describe("the simulator's settlement and scoring invariant checks", () => {
  it("accept one piece of each level on free food hexes", () => {
    const placed = withSettlements([
      { level: "settlement", at: FIRST_FOOD },
      { level: "village", at: SECOND_FOOD },
    ]);
    expect(idsOf(placed)).toEqual([]);
  });

  it("find two pieces of one level", () => {
    const doubled = withSettlements([
      { level: "village", at: FIRST_FOOD },
      { level: "village", at: SECOND_FOOD },
    ]);
    expect(idsOf(doubled)).toEqual(["one-piece-per-level"]);
  });

  it("find a settlement off a food hex, on an exhausted hex or sharing a hex", () => {
    const misplaced = withSettlements([
      { level: "settlement", at: OTHER_HEX },
      { level: "village", at: FIRST_FOOD },
      { level: "city", at: FIRST_FOOD },
    ]);
    const exhausted = {
      ...misplaced,
      hexes: misplaced.hexes.map((hex) =>
        hex.at === FIRST_FOOD ? { ...hex, exhaustedBy: SECOND_SEAT } : hex,
      ),
    };
    expect(findSettlementProblems(exhausted).map(({ id }) => id)).toEqual([
      "settlements-on-food-hexes",
      "settlements-on-food-hexes",
      "settlements-on-food-hexes",
      "settlements-on-food-hexes",
    ]);
  });

  it("find victory points that go down", () => {
    const scored = {
      ...STATE,
      tribes: STATE.tribes.map((tribe) => ({ ...tribe, victoryPoints: 2 })),
    };
    expect(scoringIdsOf(scored, STATE)).toEqual([
      "scored-points-never-drop",
      "scored-points-never-drop",
    ]);
    expect(scoringIdsOf(STATE, scored)).toEqual([]);
    expect(scoringIdsOf(scored, STATE, "undo")).toEqual([]);
  });

  it("expect the match to end exactly when a round ends with the age 6 deck empty", () => {
    const emptied = lastRoundOf(STATE, true);
    const ended = { ...emptied, winners: [1] } as const;
    const nextRound = { ...emptied, round: emptied.round + 1, turn: 1 } as const;
    expect(scoringIdsOf(emptied, ended)).toEqual([]);
    expect(scoringIdsOf(emptied, nextRound)).toEqual(["game-ends-with-the-age-6-deck"]);
    expect(scoringIdsOf(lastRoundOf(STATE, false), ended)).toEqual([
      "game-ends-with-the-age-6-deck",
    ]);
    expect(scoringIdsOf(ended, emptied)).toEqual(["game-ends-with-the-age-6-deck"]);
  });

  it("expect the match to end when a player leaves the last one alone", () => {
    const left = apply(STATE, { type: "leave_match", by: 2, seats: [2], receivedAt: 0 });
    if (!left.ok) {
      throw new Error(left.error);
    }
    const goingOn = { ...left.value, winners: null };
    expect(scoringIdsOf(STATE, left.value)).toEqual([]);
    expect(scoringIdsOf(STATE, goingOn)).toEqual(["game-ends-with-the-age-6-deck"]);
    expect(findStateProblems({ ...goingOn, turn: 2 }).map(({ id }) => id)).toEqual([
      "one-turn-at-a-time",
    ]);
  });
});
