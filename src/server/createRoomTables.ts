import type { RoomSql } from "./RoomSql";
export function createRoomTables(sql: RoomSql): void {
  sql.exec(
    `CREATE TABLE IF NOT EXISTS saved_match (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      schema_version INTEGER NOT NULL,
      seed INTEGER NOT NULL,
      setup TEXT NOT NULL,
      state TEXT NOT NULL,
      action_count INTEGER NOT NULL
    )`,
  );
  sql.exec(
    `CREATE TABLE IF NOT EXISTS action_log (
      seat INTEGER NOT NULL,
      action_id TEXT NOT NULL,
      position INTEGER NOT NULL,
      action TEXT NOT NULL,
      PRIMARY KEY (seat, action_id)
    ) WITHOUT ROWID`,
  );
}
