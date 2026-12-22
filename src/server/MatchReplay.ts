import type { ReplayAction } from "./ReplayAction";

export type MatchReplay = {
  readonly schemaVersion: number;
  readonly seed: number;
  readonly setup: unknown;
  readonly actionLog: ReadonlyArray<ReplayAction>;
};
