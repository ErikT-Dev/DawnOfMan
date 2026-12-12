import { expect, it } from "vitest";
import { readBudgetLimits } from "./readBudgetLimits.ts";

it("reads the limit of every budget in budgets.yaml as a number", () => {
  const limits = readBudgetLimits();
  expect(limits["initial-download"]).toBe(200);
  expect(limits["check-time"]).toBe(5);
  expect(Object.keys(limits)).toHaveLength(18);
});
