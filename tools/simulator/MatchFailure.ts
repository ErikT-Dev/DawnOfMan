import type { InvariantFinding } from "./InvariantFinding.ts";

export type MatchFailure = InvariantFinding & {
  readonly step: number;
  readonly stepLog: ReadonlyArray<string>;
};
