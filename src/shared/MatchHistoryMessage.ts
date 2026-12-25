import type { MatchHistoryView } from "./MatchHistoryView";

export type MatchHistoryMessage = {
  readonly type: "match_history";
  readonly protocolVersion: number;
  readonly history: MatchHistoryView;
};
