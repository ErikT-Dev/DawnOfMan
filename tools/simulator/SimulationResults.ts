import type { BudgetMeasurement } from "../../kit/tools/harness-runner/BudgetMeasurement.ts";
import type { InvariantResult } from "../../kit/tools/harness-runner/InvariantResult.ts";
import type { ReportSection } from "../../kit/tools/harness-runner/ReportSection.ts";

export type SimulationResults = {
  readonly invariants: ReadonlyArray<InvariantResult>;
  readonly measurements: ReadonlyArray<BudgetMeasurement>;
  readonly problems: ReadonlyArray<string>;
  readonly reportSection: ReportSection;
};
