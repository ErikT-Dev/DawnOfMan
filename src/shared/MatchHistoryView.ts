import type { HistoryEntryView } from "./HistoryEntryView";
import type { HistoryPlace } from "./HistoryPlace";
import type { HistoryPlayerView } from "./HistoryPlayerView";

export type MatchHistoryView = {
  readonly player: HistoryPlayerView;
  readonly entries: ReadonlyArray<HistoryEntryView>;
  readonly moreAfter: HistoryPlace | null;
};
