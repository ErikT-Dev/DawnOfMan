import * as v from "valibot";
import { hasTable } from "./hasTable";
import { MATCH_SETUP_SCHEMA } from "./MATCH_SETUP_SCHEMA";
import { MIGRATED_SAVE_VERSION } from "./MIGRATED_SAVE_VERSION";
import { readSavedSchemaVersion } from "./readSavedSchemaVersion";
import { readStoredJson } from "./readStoredJson";
import type { RoomSql } from "./RoomSql";
import { SAVE_SCHEMA_VERSION } from "./SAVE_SCHEMA_VERSION";
import { SAVED_ROOM_STATE_SCHEMA } from "./SAVED_ROOM_STATE_SCHEMA";
import { withPieceOrder } from "./withPieceOrder";

const OLD_ROW_SCHEMA = v.object({ setup: v.string(), state: v.string() });

export function migrateSavedMatch(sql: RoomSql): void {
  if (readSavedSchemaVersion(sql) !== MIGRATED_SAVE_VERSION) {
    return;
  }
  const old = v.parse(OLD_ROW_SCHEMA, sql.exec("SELECT setup, state FROM saved_match").one());
  const state = v.parse(SAVED_ROOM_STATE_SCHEMA, withPieceOrder(JSON.parse(old.state)));
  const setup = JSON.stringify({
    ...readStoredJson(old.setup, MATCH_SETUP_SCHEMA),
    migratedFrom: MIGRATED_SAVE_VERSION,
  });
  if (hasTable(sql, "match_replays")) {
    sql.exec(
      `UPDATE match_replays SET setup = ? WHERE setup = ?
AND seed = (SELECT seed FROM saved_match)`,
      setup,
      old.setup,
    );
  }
  sql.exec(
    "UPDATE saved_match SET schema_version = ?, setup = ?, state = ?",
    SAVE_SCHEMA_VERSION,
    setup,
    JSON.stringify(state),
  );
}
