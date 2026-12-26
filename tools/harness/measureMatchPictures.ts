import { statSync } from "node:fs";
import type { BudgetMeasurement } from "../../kit/tools/harness-runner/BudgetMeasurement.ts";

const BYTES_PER_KB = 1000;

export function measureMatchPictures(files: ReadonlyArray<string>): BudgetMeasurement {
  const bytes = files.reduce((total, file) => total + statSync(file).size, 0);
  return { budget: "match-pictures", value: Math.round(bytes / BYTES_PER_KB) };
}
