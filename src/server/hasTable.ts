import type { RoomSql } from "./RoomSql";

export function hasTable(sql: RoomSql, name: string): boolean {
  return (
    sql.exec("SELECT name FROM sqlite_master WHERE type = 'table' AND name = ?", name).toArray()
      .length > 0
  );
}
