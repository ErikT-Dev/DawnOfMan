import * as v from "valibot";
import { ACCOUNT_COLUMNS } from "./ACCOUNT_COLUMNS";
import { ACCOUNT_ROW_SCHEMA } from "./ACCOUNT_ROW_SCHEMA";
import type { AccountId } from "../shared/AccountId";
import type { StoredAccount } from "./StoredAccount";

export async function findAccount(db: D1Database, id: AccountId): Promise<StoredAccount | null> {
  const row = await db
    .prepare(`SELECT ${ACCOUNT_COLUMNS} FROM accounts WHERE id = ?`)
    .bind(id)
    .first();
  return row === null ? null : v.parse(ACCOUNT_ROW_SCHEMA, row);
}
