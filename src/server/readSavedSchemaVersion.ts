import type { RoomSql } from "./RoomSql";
import * as v from "valibot";
import { hasTable } from "./hasTable";

const VERSION_ROW_SCHEMA = v.object({ schemaVersion: v.number() });

export function readSavedSchemaVersion(sql: RoomSql): number | null {
  if (!hasTable(sql, "saved_match")) {
    return null;
  }
  const [row] = sql.exec("SELECT schema_version AS schemaVersion FROM saved_match").toArray();
  return row === undefined ? null : v.parse(VERSION_ROW_SCHEMA, row).schemaVersion;
}
