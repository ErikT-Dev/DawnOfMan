import { existsSync, readFileSync } from "node:fs";
import { isRecord } from "../../kit/tools/harness-check/isRecord.ts";
import type { BudgetMeasurement } from "../../kit/tools/harness-runner/BudgetMeasurement.ts";

export function readCheckMeasurements(file: string): ReadonlyArray<BudgetMeasurement> {
  if (!existsSync(file)) {
    return [];
  }
  const saved: unknown = JSON.parse(readFileSync(file, "utf8"));
  if (!isRecord(saved)) {
    return [];
  }
  return Object.entries(saved).flatMap(([budget, value]) =>
    typeof value === "number" ? [{ budget, value }] : [],
  );
}
