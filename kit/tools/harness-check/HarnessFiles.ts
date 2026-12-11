import type { RuleSpec } from "./RuleSpec.ts";
import type { RuleSpecText } from "./RuleSpecText.ts";
import type { ScenarioFile } from "./ScenarioFile.ts";

export type HarnessFiles = {
  readonly scenarioFiles: ReadonlyArray<ScenarioFile>;
  readonly ruleSpecList: ReadonlyArray<RuleSpec>;
  readonly ruleSpecs: ReadonlyArray<RuleSpecText>;
  readonly harnessText: string;
  readonly scenarioFormat: unknown;
  readonly coverageExceptions: unknown;
  readonly invariants: unknown;
  readonly budgets: unknown;
  readonly required: unknown;
  readonly planOverview: string;
};
