import type { RoomSql } from "./RoomSql";

export function deleteChat(sql: RoomSql): void {
  sql.exec("DROP TABLE IF EXISTS chat_messages");
}
