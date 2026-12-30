import type { MatchSetup } from "./MatchSetup";
import type { ReplayAction } from "./ReplayAction";

export type MatchReplay = {
  readonly schemaVersion: number;
  readonly isReplayable: boolean;
  readonly seed: number;
  readonly setup: MatchSetup;
  readonly actionLog: ReadonlyArray<ReplayAction>;
};
