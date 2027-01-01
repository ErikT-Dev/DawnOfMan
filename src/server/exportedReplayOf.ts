import * as v from "valibot";
import { ACTION_LOG_AS_JSON } from "./ACTION_LOG_AS_JSON";
import { hasTable } from "./hasTable";
import { MATCH_SETUP_SCHEMA } from "./MATCH_SETUP_SCHEMA";
import type { MatchReplay } from "./MatchReplay";
import { readStoredJson } from "./readStoredJson";
import type { RoomSql } from "./RoomSql";
import { SAVE_SCHEMA_VERSION } from "./SAVE_SCHEMA_VERSION";

const REPLAY_ROW_SCHEMA = v.object({
  schemaVersion: v.number(),
  seed: v.number(),
  setup: v.string(),
  actionLog: v.string(),
});

const ACTION_LOG_SCHEMA = v.array(v.object({ actionId: v.string(), action: v.unknown() }));

const CURRENT_MATCH = `SELECT schema_version AS schemaVersion, seed, setup,
${ACTION_LOG_AS_JSON} AS actionLog FROM saved_match`;

const LATEST_ENDED_MATCH = `SELECT schema_version AS schemaVersion, seed, setup,
action_log AS actionLog FROM match_replays ORDER BY id DESC LIMIT 1`;

function latestReplayIn(sql: RoomSql): MatchReplay | null {
  const current = hasTable(sql, "saved_match") ? sql.exec(CURRENT_MATCH).toArray() : [];
  const ended = hasTable(sql, "match_replays") ? sql.exec(LATEST_ENDED_MATCH).toArray() : [];
  const [row] = [...current, ...ended];
  if (row === undefined) {
    return null;
  }
  const { schemaVersion, seed, setup, actionLog } = v.parse(REPLAY_ROW_SCHEMA, row);
  const playedWith = readStoredJson(setup, MATCH_SETUP_SCHEMA);
  return {
    schemaVersion,
    isReplayable: schemaVersion === SAVE_SCHEMA_VERSION && playedWith.migratedFrom === undefined,
    seed,
    setup: playedWith,
    actionLog: readStoredJson(actionLog, ACTION_LOG_SCHEMA),
  };
}

export function exportedReplayOf(sql: RoomSql): string | null {
  const replay = latestReplayIn(sql);
  return replay === null ? null : JSON.stringify(replay);
}
