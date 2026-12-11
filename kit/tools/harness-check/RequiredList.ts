import type { RequiredId } from "./RequiredId.ts";
import type { RequiredScenario } from "./RequiredScenario.ts";

export type RequiredList = {
  readonly scenarios: ReadonlyArray<RequiredScenario>;
  readonly invariants: ReadonlyArray<RequiredId>;
  readonly budgets: ReadonlyArray<RequiredId>;
};
