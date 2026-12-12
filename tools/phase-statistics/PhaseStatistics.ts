import type { PhaseMeasurement } from "./PhaseMeasurement.ts";

export type PhaseStatistics = PhaseMeasurement & {
  readonly phase: string;
  readonly name: string;
  readonly weeklyUsageAtStart: number | null;
  readonly weeklyUsageAtEnd: number | null;
};
