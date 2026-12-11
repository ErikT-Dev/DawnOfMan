import type { BudgetMeasurement } from "./BudgetMeasurement.ts";
import type { InvariantResult } from "./InvariantResult.ts";
import type { ReportSection } from "./ReportSection.ts";

export type ProjectResults = {
  readonly invariants: ReadonlyArray<InvariantResult>;
  readonly measurements: ReadonlyArray<BudgetMeasurement>;
  readonly problems: ReadonlyArray<string>;
  readonly reportSections: ReadonlyArray<ReportSection>;
};
