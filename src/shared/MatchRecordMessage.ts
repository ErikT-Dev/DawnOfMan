import type { MatchRecordView } from "./MatchRecordView";

export type MatchRecordMessage = {
  readonly type: "match_record";
  readonly protocolVersion: number;
  readonly record: MatchRecordView;
};
