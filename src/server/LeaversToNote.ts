import * as v from "valibot";
import { ACCOUNT_ID_SCHEMA } from "../shared/ACCOUNT_ID_SCHEMA";
import type { AccountId } from "../shared/AccountId";
import type { ClosedMatch } from "./ClosedMatch";
import type { DayActions } from "./DayActions";
import { hasTable } from "./hasTable";
import { noteMatchLeavers } from "./noteMatchLeavers";
import type { RoomSql } from "./RoomSql";

type LeftMatch = {
  readonly closed: () => ClosedMatch | null;
  readonly dayActions: () => DayActions;
};

const CREATE_TABLE = `CREATE TABLE IF NOT EXISTS leavers_to_note (
  account TEXT PRIMARY KEY
) WITHOUT ROWID`;

const ROWS_SCHEMA = v.array(v.object({ account: ACCOUNT_ID_SCHEMA }));

export class LeaversToNote {
  constructor(private readonly sql: RoomSql) {}

  keep(accounts: ReadonlyArray<AccountId>): void {
    this.sql.exec(CREATE_TABLE);
    this.sql.exec(
      "INSERT OR IGNORE INTO leavers_to_note (account) SELECT value FROM json_each(?)",
      JSON.stringify(accounts),
    );
  }

  hasAny(): boolean {
    return this.accounts().length > 0;
  }

  async note(env: Env, roomId: string, match: LeftMatch): Promise<void> {
    const accounts = this.accounts();
    if (accounts.length === 0) {
      return;
    }
    const closed = match.closed();
    await noteMatchLeavers(env, { roomId, accounts, closed, dayActions: match.dayActions() });
    this.sql.exec(
      "DELETE FROM leavers_to_note WHERE account IN (SELECT value FROM json_each(?))",
      JSON.stringify(accounts),
    );
  }

  private accounts(): ReadonlyArray<AccountId> {
    const rows = hasTable(this.sql, "leavers_to_note")
      ? this.sql.exec("SELECT account FROM leavers_to_note").toArray()
      : [];
    return v.parse(ROWS_SCHEMA, rows).map(({ account }) => account);
  }
}
