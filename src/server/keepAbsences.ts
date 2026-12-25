import * as v from "valibot";
import type { Absence } from "./Absence";
import type { AccountId } from "../shared/AccountId";
import { ACCOUNT_ID_SCHEMA } from "../shared/ACCOUNT_ID_SCHEMA";
import type { RoomSql } from "./RoomSql";

const ABSENCES_SCHEMA = v.array(v.object({ account: ACCOUNT_ID_SCHEMA, awayAt: v.number() }));

export function keepAbsences(
  sql: RoomSql,
  away: ReadonlyArray<AccountId>,
  now: number,
): ReadonlyArray<Absence> {
  const accounts = JSON.stringify(away);
  sql.exec(
    `CREATE TABLE IF NOT EXISTS away_players (
      account TEXT PRIMARY KEY,
      away_at INTEGER NOT NULL
    ) WITHOUT ROWID`,
  );
  sql.exec(
    "DELETE FROM away_players WHERE account NOT IN (SELECT value FROM json_each(?))",
    accounts,
  );
  sql.exec(
    "INSERT OR IGNORE INTO away_players (account, away_at) SELECT value, ? FROM json_each(?)",
    now,
    accounts,
  );
  return v.parse(
    ABSENCES_SCHEMA,
    sql.exec("SELECT account, away_at AS awayAt FROM away_players ORDER BY away_at").toArray(),
  );
}
