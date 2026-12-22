import { describe, expect, it } from "vitest";
import { createMatch } from "../../src/rules/createMatch.ts";
import { createStateFromGiven } from "../../src/rules/createStateFromGiven.ts";
import { fullTraditionCounts } from "../../src/rules/fullTraditionCounts.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import type { Tribe } from "../../src/rules/Tribe.ts";
import { findTribeProblems } from "./findTribeProblems.ts";

const GIVEN_STATE = createStateFromGiven({
  hexes: [{ at: "0,0", hex: 2 }],
  tribes: { 1: { units: [{ at: "0,0" }] }, 2: { units: [] } },
});

function withFirstTribe(change: Partial<Tribe>, state: GameState = GIVEN_STATE): GameState {
  return {
    ...state,
    tribes: state.tribes.map((tribe) => (tribe.seat === 1 ? { ...tribe, ...change } : tribe)),
  };
}

function problemsOf(state: GameState): ReadonlyArray<string> {
  return findTribeProblems(state).map(({ id, problem }) => `${id}: ${problem}`);
}

describe("the simulator's checks of the tribe's board", () => {
  it("find nothing wrong in a match as it starts", () => {
    expect(problemsOf(createMatch(4, 1, 0).state)).toEqual([]);
  });

  it("find a pool over its limit, a second Idea and a negative resource", () => {
    const resources = {
      Opportunity: -1,
      Skill: 9,
      Culture: 0,
      Morale: 0,
      Production: 0,
      Idea: 2,
      Birth: 0,
    };
    expect(problemsOf(withFirstTribe({ resources, resourceLimit: 6 }))).toEqual([
      "pool-within-limit: seat 1 holds 10 resources over its limit of 6",
      "pool-within-limit: seat 1 holds 2 Ideas",
      "pool-within-limit: seat 1 holds -1 Opportunity",
    ]);
  });

  it("find Food, Health, experience and craft outside their bounds", () => {
    const broken = withFirstTribe({
      food: -1,
      foodLimit: 6,
      health: 0,
      healthLimit: 8,
      experience: 11,
      craft: 5,
    });
    expect(problemsOf(broken)).toEqual([
      "tracks-within-bounds: seat 1's Food is -1, outside 0 to 6",
      "tracks-within-bounds: seat 1's Health is 0, outside 1 to 8",
      "tracks-within-bounds: seat 1's experience is 11, outside 0 to 10",
      "tracks-within-bounds: seat 1's craft is 5, outside 0 to 4",
    ]);
  });

  it("count Healthier life in the Health limit", () => {
    const healthier = withFirstTribe({
      health: 9,
      healthLimit: 8,
      traditions: fullTraditionCounts({ "Healthier life": 1 }),
    });
    expect(problemsOf(healthier)).toEqual([]);
  });

  it("accept Health 0 only while that tribe chooses a unit to lose", () => {
    const starving = withFirstTribe({ health: 0 });
    expect(problemsOf({ ...starving, waitingChoice: { kind: "lose_unit", by: 1 } })).toEqual([]);
    expect(problemsOf({ ...starving, waitingChoice: { kind: "lose_unit", by: 2 } })).toHaveLength(
      1,
    );
  });

  it("find Action and Influence left below 0", () => {
    expect(problemsOf(withFirstTribe({ action: -1, influence: -2 }))).toEqual([
      "counts-not-negative: seat 1 has -1 Action left",
      "counts-not-negative: seat 1 has -2 Influence left",
    ]);
  });
});
