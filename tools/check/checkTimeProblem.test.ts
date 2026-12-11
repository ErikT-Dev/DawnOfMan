import { expect, it } from "vitest";
import { checkTimeProblem } from "./checkTimeProblem.ts";

it("accepts a local check within the time budget", () => {
  expect(checkTimeProblem({ minutes: 4.5, limitMinutes: 5, isCi: false })).toBeUndefined();
});

it("fails a local check over the time budget", () => {
  expect(checkTimeProblem({ minutes: 5.25, limitMinutes: 5, isCi: false })).toBe(
    "npm run check took 5.25 minutes, over the check-time budget of 5 minutes.",
  );
});

it("accepts a check on CI over the time budget", () => {
  expect(checkTimeProblem({ minutes: 9, limitMinutes: 5, isCi: true })).toBeUndefined();
});
