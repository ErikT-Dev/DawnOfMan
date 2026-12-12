import type { RoomSql } from "./RoomSql";
import { loggedActionFromRow } from "./loggedActionFromRow";
import { readMatchRow } from "./readMatchRow";
import { readSavedSchemaVersion } from "./readSavedSchemaVersion";
import type { SavedMatch } from "./SavedMatch";

export function loadSavedMatch(sql: RoomSql): SavedMatch | null {
  const schemaVersion = readSavedSchemaVersion(sql);
  if (schemaVersion === null) {
    return null;
  }
  const { seed, setup, state } = readMatchRow(sql);
  const actionLog = sql
    .exec("SELECT action_id AS actionId, action FROM action_log ORDER BY position")
    .toArray()
    .map(loggedActionFromRow);
  return { schemaVersion, seed, setup, actionLog, state };
}
