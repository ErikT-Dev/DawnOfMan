import type { RoomSql } from "./RoomSql";
import * as v from "valibot";

const VERSION_ROW_SCHEMA = v.object({ schemaVersion: v.number() });

function hasSavedMatchTable(sql: RoomSql): boolean {
  return (
    sql
      .exec("SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'saved_match'")
      .toArray().length > 0
  );
}

export function readSavedSchemaVersion(sql: RoomSql): number | null {
  if (!hasSavedMatchTable(sql)) {
    return null;
  }
  const [row] = sql.exec("SELECT schema_version AS schemaVersion FROM saved_match").toArray();
  return row === undefined ? null : v.parse(VERSION_ROW_SCHEMA, row).schemaVersion;
}
