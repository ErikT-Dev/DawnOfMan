import type { AccountId } from "../shared/AccountId";
import type { RoomSql } from "./RoomSql";

const CREATE_REMATCH_QUESTION = `CREATE TABLE IF NOT EXISTS rematch_question (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  asked_at INTEGER NOT NULL,
  players TEXT NOT NULL,
  accepted TEXT NOT NULL
)`;

export function askRematch(sql: RoomSql, players: ReadonlyArray<AccountId>, now: number): void {
  sql.exec(CREATE_REMATCH_QUESTION);
  sql.exec(
    `INSERT OR REPLACE INTO rematch_question (id, asked_at, players, accepted)
VALUES (1, ?, ?, '[]')`,
    now,
    JSON.stringify(players),
  );
}
