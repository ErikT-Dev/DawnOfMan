import type { HarnessOutcome } from "./HarnessOutcome.ts";
import type { ReportSection } from "./ReportSection.ts";

export type ReportInput = {
  readonly outcome: HarnessOutcome;
  readonly projectSections: ReadonlyArray<ReportSection>;
  readonly generatedAt: string;
};
