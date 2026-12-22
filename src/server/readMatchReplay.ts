import * as v from "valibot";
import { MATCH_SETUP_SCHEMA } from "./MATCH_SETUP_SCHEMA";
import type { MatchReplay } from "./MatchReplay";
import { readSavedSchemaVersion } from "./readSavedSchemaVersion";
import { readStoredJson } from "./readStoredJson";
import type { RoomSql } from "./RoomSql";

const MATCH_ROW_SCHEMA = v.object({ seed: v.number(), setup: v.string() });
const ACTION_ROW_SCHEMA = v.object({ actionId: v.string(), action: v.string() });

export function readMatchReplay(sql: RoomSql): MatchReplay | null {
  const schemaVersion = readSavedSchemaVersion(sql);
  if (schemaVersion === null) {
    return null;
  }
  const { seed, setup } = v.parse(
    MATCH_ROW_SCHEMA,
    sql.exec("SELECT seed, setup FROM saved_match").one(),
  );
  const actionLog = sql
    .exec("SELECT action_id AS actionId, action FROM action_log ORDER BY position")
    .toArray()
    .map((row) => {
      const { actionId, action } = v.parse(ACTION_ROW_SCHEMA, row);
      return { actionId, action: readStoredJson(action, v.unknown()) };
    });
  return { schemaVersion, seed, setup: readStoredJson(setup, MATCH_SETUP_SCHEMA), actionLog };
}
