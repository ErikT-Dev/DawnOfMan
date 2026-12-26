import type { BudgetMeasurement } from "../../kit/tools/harness-runner/BudgetMeasurement.ts";
import { kilobytesOf } from "./kilobytesOf.ts";

type HomePictures = {
  readonly backgrounds: ReadonlyArray<string>;
  readonly panel: ReadonlyArray<string>;
};

export function measureHomePictures({ backgrounds, panel }: HomePictures): BudgetMeasurement {
  const visits = backgrounds.map((background) => kilobytesOf([background, ...panel]));
  return { budget: "home-pictures", value: Math.max(...visits) };
}
