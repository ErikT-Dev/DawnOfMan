import { describe, expect, it } from "vitest";
import { describeFailure } from "./describeFailure.ts";
import { fastestSlowestAction } from "./fastestSlowestAction.ts";
import { simulateMatch } from "./simulateMatch.ts";

const OPTIONS = {
  seed: 42,
  players: 3,
  maxSteps: 60,
  acceptedActions: Number.POSITIVE_INFINITY,
  hostileShare: 0.3,
  shouldCheckInvariants: true,
} as const;

describe("simulateMatch", () => {
  it("plays the same match again from the same seed", () => {
    const { actionMilliseconds: firstTimes, ...first } = simulateMatch(OPTIONS);
    const { actionMilliseconds: secondTimes, ...second } = simulateMatch(OPTIONS);
    expect(second).toEqual(first);
    expect(secondTimes).toHaveLength(firstTimes.length);
  });

  it("plays random and hostile steps with every invariant holding", () => {
    const match = simulateMatch(OPTIONS);
    expect(match.failures).toEqual([]);
    expect([match.steps, match.accepted > 0, match.rejected > 0]).toEqual([60, true, true]);
  });

  it("stops once the match has the accepted actions it asked for", () => {
    const match = simulateMatch({ ...OPTIONS, acceptedActions: 10, hostileShare: 0 });
    expect([match.accepted, match.mostRowsWrittenPerAction]).toEqual([10, 2]);
  });

  it("describes a failure with its seed and the steps that lead to it", () => {
    const failure = {
      id: "one-unit-per-hex",
      problem: "hex 0,0 holds more than one unit",
      step: 2,
      stepLog: ["seat 1 end_turn", "seat 2 end_turn"],
    };
    expect(
      describeFailure(
        { options: OPTIONS, match: simulateMatch({ ...OPTIONS, maxSteps: 0 }) },
        failure,
      ),
    ).toBe(
      "seed 42, 3 players, after step 2: hex 0,0 holds more than one unit (steps: 1. seat 1 end_turn; 2. seat 2 end_turn)",
    );
  });
});

describe("fastestSlowestAction", () => {
  it("keeps each action's fastest repeat and reports the slowest of those", () => {
    expect(
      fastestSlowestAction([
        [3, 9, 1],
        [4, 2, 1],
        [1, 5, 2],
      ]),
    ).toBe(2);
    expect(fastestSlowestAction([])).toBe(0);
  });
});
