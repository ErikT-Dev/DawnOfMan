import type { SiteFailure } from "../hosts/SiteFailure";
import type { MatchHistoryView } from "../shared/MatchHistoryView";
import type { MatchRecordView } from "../shared/MatchRecordView";
import type { ReasonCode } from "../shared/ReasonCode";

export type HistoryStoreState = {
  readonly history: MatchHistoryView | null;
  readonly record: MatchRecordView | null;
  readonly problem: ReasonCode | SiteFailure | null;
  readonly isReading: boolean;
};
