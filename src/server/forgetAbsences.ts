import { hasTable } from "./hasTable";
import type { RoomSql } from "./RoomSql";

export function forgetAbsences(sql: RoomSql): void {
  if (hasTable(sql, "away_players")) {
    sql.exec("DROP TABLE away_players");
  }
}
