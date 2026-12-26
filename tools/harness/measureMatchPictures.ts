import type { BudgetMeasurement } from "../../kit/tools/harness-runner/BudgetMeasurement.ts";
import { kilobytesOf } from "./kilobytesOf.ts";

export function measureMatchPictures(files: ReadonlyArray<string>): BudgetMeasurement {
  return { budget: "match-pictures", value: kilobytesOf(files) };
}
