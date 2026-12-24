import type { RoomSql } from "./RoomSql";

export function forgetMatch(sql: RoomSql): void {
  sql.exec("DROP TABLE IF EXISTS action_log");
  sql.exec("DROP TABLE IF EXISTS saved_match");
  sql.exec("DROP TABLE IF EXISTS rematch_question");
  sql.exec("DROP TABLE IF EXISTS everyone_away");
  sql.exec("DROP TABLE IF EXISTS close_vote");
}
