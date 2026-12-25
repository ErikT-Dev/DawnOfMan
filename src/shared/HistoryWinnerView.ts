import type { HistoryPlayerView } from "./HistoryPlayerView";

export type HistoryWinnerView = {
  readonly player: HistoryPlayerView | null;
  readonly totalPoints: number;
};
