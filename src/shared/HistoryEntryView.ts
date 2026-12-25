import type { HistoryWinnerView } from "./HistoryWinnerView";
import type { TribeResult } from "./TribeResult";

export type HistoryEntryView = Pick<TribeResult, "result" | "place"> & {
  readonly recordId: string;
  readonly endedAt: number;
  readonly totalPoints: number;
  readonly winners: ReadonlyArray<HistoryWinnerView>;
  readonly playerCount: number;
  readonly rounds: number;
};
