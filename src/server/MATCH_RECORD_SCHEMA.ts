import * as v from "valibot";
import { ACCOUNT_ID_SCHEMA } from "../shared/ACCOUNT_ID_SCHEMA";
import { TRIBE_RESULT_ENTRIES } from "../shared/TRIBE_RESULT_ENTRIES";
import type { MatchRecord } from "./MatchRecord";
import { readStoredJson } from "./readStoredJson";

const RECORD_SCHEMA = v.object({
  startedAt: v.number(),
  endedAt: v.number(),
  playedMs: v.number(),
  rounds: v.number(),
  players: v.array(v.object({ account: ACCOUNT_ID_SCHEMA, ...TRIBE_RESULT_ENTRIES })),
});

export const MATCH_RECORD_SCHEMA: v.GenericSchema<unknown, MatchRecord> = v.pipe(
  v.string(),
  v.transform((record) => readStoredJson(record, RECORD_SCHEMA)),
);
