import type { BudgetMeasurement } from "../../kit/tools/harness-runner/BudgetMeasurement.ts";
import { kilobytesOf } from "./kilobytesOf.ts";

export function measureHomePictures(files: ReadonlyArray<string>): BudgetMeasurement {
  return { budget: "home-pictures", value: kilobytesOf(files) };
}
