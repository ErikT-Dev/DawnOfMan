import type { LoggedAction } from "./LoggedAction";

export type MatchReplay = {
  readonly seed: number;
  readonly actionLog: ReadonlyArray<LoggedAction>;
};
