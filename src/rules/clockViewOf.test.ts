import { describe, expect, it } from "vitest";
import { clockViewOf } from "./clockViewOf";
import { createStateFromGiven } from "./createStateFromGiven";

describe("clockViewOf", () => {
  it("shows whose turn clock runs, its deadline and the end of its free time", () => {
    const state = createStateFromGiven({ round: 2, turn: 2 });
    expect(clockViewOf(state)).toEqual({
      kind: "turn",
      seat: 2,
      deadline: 216_000,
      freeTimeEndsAt: 75_000,
    });
  });

  it("counts the time already used in the turn", () => {
    const state = createStateFromGiven({ round: 2, clockMs: 30_000 });
    expect(clockViewOf(state)).toMatchObject({ deadline: 186_000, freeTimeEndsAt: 45_000 });
  });

  it("ends the turn when the free time and the time bank run out before the time limit", () => {
    const state = createStateFromGiven({ round: 2, tribes: { 1: { timeBankMs: 30_000 } } });
    expect(clockViewOf(state)).toMatchObject({ deadline: 105_000 });
  });

  it("shows no clock once the match is over", () => {
    const state = { ...createStateFromGiven({}), winners: [1 as const] };
    expect(clockViewOf(state)).toBeNull();
  });
});
