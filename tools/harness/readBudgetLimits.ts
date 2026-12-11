import { readFileSync } from "node:fs";
import { parse } from "yaml";
import { HARNESS_PATHS } from "../../kit/tools/harness-check/HARNESS_PATHS.ts";
import { readBudgetEntries } from "../../kit/tools/harness-runner/readBudgetEntries.ts";

export function readBudgetLimits(): Readonly<Record<string, number>> {
  const entries = readBudgetEntries(parse(readFileSync(HARNESS_PATHS.budgets, "utf8")));
  return Object.fromEntries(
    entries
      .filter(({ limit }) => limit.trim() !== "" && Number.isFinite(Number(limit)))
      .map(({ id, limit }) => [id, Number(limit)]),
  );
}
