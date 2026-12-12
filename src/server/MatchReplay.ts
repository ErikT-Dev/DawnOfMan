import type { ReplayAction } from "./ReplayAction";

export type MatchReplay = {
  readonly schemaVersion: number;
  readonly seed: number;
  readonly actionLog: ReadonlyArray<ReplayAction>;
};
