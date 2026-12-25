import type { RecordedPlayerView } from "./RecordedPlayerView";

export type MatchRecordView = {
  readonly recordId: string;
  readonly startedAt: number;
  readonly endedAt: number;
  readonly playedMs: number;
  readonly rounds: number;
  readonly players: ReadonlyArray<RecordedPlayerView>;
};
