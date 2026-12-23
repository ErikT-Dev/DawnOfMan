import { expect, it } from "vitest";
import { SITE_EMAILS_PER_DAY } from "../../src/server/SITE_EMAILS_PER_DAY.ts";
import { readBudgetLimits } from "./readBudgetLimits.ts";

it("reads the limit of every budget in budgets.yaml as a number", () => {
  const limits = readBudgetLimits();
  expect(limits["initial-download"]).toBe(200);
  expect(limits["check-time"]).toBe(5);
  expect(limits["emails-per-day"]).toBe(SITE_EMAILS_PER_DAY);
  expect(Object.keys(limits)).toHaveLength(18);
});
