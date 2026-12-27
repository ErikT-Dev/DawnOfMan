import { readdirSync } from "node:fs";
import { join } from "node:path";
import type { BudgetMeasurement } from "../../kit/tools/harness-runner/BudgetMeasurement.ts";
import { kilobytesOf } from "./kilobytesOf.ts";

function largestIn(folder: string): number {
  const sizes = readdirSync(folder).map((file) => kilobytesOf([join(folder, file)]));
  return Math.max(0, ...sizes);
}

export function measureTechPictures(folder: string): ReadonlyArray<BudgetMeasurement> {
  return [
    { budget: "tech-picture-small", value: largestIn(join(folder, "small")) },
    { budget: "tech-picture-large", value: largestIn(join(folder, "large")) },
  ];
}
