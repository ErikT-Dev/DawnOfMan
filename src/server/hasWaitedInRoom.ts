import { hasTable } from "./hasTable";
import type { RoomSql } from "./RoomSql";

export function hasWaitedInRoom(sql: RoomSql): boolean {
  return hasTable(sql, "away_players");
}
