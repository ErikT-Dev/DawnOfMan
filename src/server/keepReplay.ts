import * as v from "valibot";
import { ACTION_LOG_AS_JSON } from "./ACTION_LOG_AS_JSON";
import type { RoomSql } from "./RoomSql";

const CREATE_REPLAYS = `CREATE TABLE IF NOT EXISTS match_replays (
  id INTEGER PRIMARY KEY,
  code TEXT NOT NULL,
  ended_at INTEGER NOT NULL,
  schema_version INTEGER NOT NULL,
  seed INTEGER NOT NULL,
  setup TEXT NOT NULL,
  action_log TEXT NOT NULL
)`;

const KEEP_REPLAY = `INSERT INTO match_replays (code, ended_at, schema_version, seed, setup, action_log)
SELECT ?, ?, schema_version, seed, setup, ${ACTION_LOG_AS_JSON} FROM saved_match
WHERE NOT EXISTS (SELECT 1 FROM match_replays AS kept
WHERE kept.seed = saved_match.seed AND kept.setup = saved_match.setup)`;

const ENDED_ROW_SCHEMA = v.object({ endedAt: v.number() });

export function keepReplay(sql: RoomSql, code: string, now: number): number {
  sql.exec(CREATE_REPLAYS);
  sql.exec(KEEP_REPLAY, code, now);
  const latest = sql
    .exec("SELECT ended_at AS endedAt FROM match_replays ORDER BY id DESC LIMIT 1")
    .one();
  return v.parse(ENDED_ROW_SCHEMA, latest).endedAt;
}
