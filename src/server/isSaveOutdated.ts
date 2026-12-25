import { readSavedSchemaVersion } from "./readSavedSchemaVersion";
import type { RoomSql } from "./RoomSql";
import { SAVE_SCHEMA_VERSION } from "./SAVE_SCHEMA_VERSION";

export function isSaveOutdated(sql: RoomSql): boolean {
  const savedVersion = readSavedSchemaVersion(sql);
  return savedVersion !== null && savedVersion !== SAVE_SCHEMA_VERSION;
}
