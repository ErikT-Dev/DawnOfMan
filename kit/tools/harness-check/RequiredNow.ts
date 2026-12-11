import type { RequiredScenario } from "./RequiredScenario.ts";

export type RequiredNow = {
  readonly scenarios: ReadonlyArray<Pick<RequiredScenario, "file" | "name">>;
  readonly invariants: ReadonlyArray<string>;
  readonly budgets: ReadonlyArray<string>;
};
