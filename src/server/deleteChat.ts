import type { RoomSql } from "./RoomSql";

export function deleteChat(sql: RoomSql): void {
  sql.exec("DROP TABLE IF EXISTS chat_messages");
  sql.exec("DROP TABLE IF EXISTS chat_players");
  sql.exec("DROP TABLE IF EXISTS chat_mutes");
}
