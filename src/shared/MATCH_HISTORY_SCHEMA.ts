import * as v from "valibot";
import { HISTORY_PLACE_SCHEMA } from "./HISTORY_PLACE_SCHEMA";
import { HISTORY_PLAYER_SCHEMA } from "./HISTORY_PLAYER_SCHEMA";
import { HISTORY_WINNER_ENTRIES } from "./HISTORY_WINNER_ENTRIES";
import type { MatchHistoryView } from "./MatchHistoryView";
import { TRIBE_RESULT_ENTRIES } from "./TRIBE_RESULT_ENTRIES";

export const MATCH_HISTORY_SCHEMA: v.GenericSchema<unknown, MatchHistoryView> = v.object({
  player: HISTORY_PLAYER_SCHEMA,
  entries: v.array(
    v.object({
      recordId: v.string(),
      endedAt: v.number(),
      result: TRIBE_RESULT_ENTRIES.result,
      place: TRIBE_RESULT_ENTRIES.place,
      totalPoints: v.number(),
      winners: v.array(v.object(HISTORY_WINNER_ENTRIES)),
      playerCount: v.number(),
      rounds: v.number(),
    }),
  ),
  moreAfter: v.nullable(HISTORY_PLACE_SCHEMA),
});
