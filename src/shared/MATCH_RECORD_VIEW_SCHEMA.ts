import * as v from "valibot";
import { HISTORY_WINNER_ENTRIES } from "./HISTORY_WINNER_ENTRIES";
import type { MatchRecordView } from "./MatchRecordView";
import { TRIBE_RESULT_ENTRIES } from "./TRIBE_RESULT_ENTRIES";

export const MATCH_RECORD_VIEW_SCHEMA: v.GenericSchema<unknown, MatchRecordView> = v.object({
  recordId: v.string(),
  startedAt: v.number(),
  endedAt: v.number(),
  playedMs: v.number(),
  rounds: v.number(),
  players: v.array(v.object({ ...HISTORY_WINNER_ENTRIES, ...TRIBE_RESULT_ENTRIES })),
});
