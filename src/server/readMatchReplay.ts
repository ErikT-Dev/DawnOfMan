import * as v from "valibot";
import type { MatchReplay } from "./MatchReplay";
import { readSavedSchemaVersion } from "./readSavedSchemaVersion";
import { readStoredJson } from "./readStoredJson";
import type { RoomSql } from "./RoomSql";

const SEED_ROW_SCHEMA = v.object({ seed: v.number() });
const ACTION_ROW_SCHEMA = v.object({ actionId: v.string(), action: v.string() });

export function readMatchReplay(sql: RoomSql): MatchReplay | null {
  const schemaVersion = readSavedSchemaVersion(sql);
  if (schemaVersion === null) {
    return null;
  }
  const { seed } = v.parse(SEED_ROW_SCHEMA, sql.exec("SELECT seed FROM saved_match").one());
  const actionLog = sql
    .exec("SELECT action_id AS actionId, action FROM action_log ORDER BY position")
    .toArray()
    .map((row) => {
      const { actionId, action } = v.parse(ACTION_ROW_SCHEMA, row);
      return { actionId, action: readStoredJson(action, v.unknown()) };
    });
  return { schemaVersion, seed, actionLog };
}
