import type { RoomSql } from "./RoomSql";
import { createRoomTables } from "./createRoomTables";
import type { MatchSetup } from "./MatchSetup";
import { SAVE_SCHEMA_VERSION } from "./SAVE_SCHEMA_VERSION";
import type { SavedRoomState } from "./SavedRoomState";

export function saveNewMatch(
  sql: RoomSql,
  seed: number,
  setup: MatchSetup,
  state: SavedRoomState,
): void {
  createRoomTables(sql);
  sql.exec(
    `INSERT INTO saved_match (id, schema_version, seed, setup, state, action_count)
     VALUES (1, ?, ?, ?, ?, 0)`,
    SAVE_SCHEMA_VERSION,
    seed,
    JSON.stringify(setup),
    JSON.stringify(state),
  );
}
