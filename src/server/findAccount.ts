import * as v from "valibot";
import type { AccountKey } from "./AccountKey";
import { ACCOUNT_ROW_SCHEMA } from "./ACCOUNT_ROW_SCHEMA";
import { sha256Hex } from "./sha256Hex";
import type { StoredAccount } from "./StoredAccount";

const ACCOUNT_COLUMNS = "id, username, registered AS isRegistered, room_id AS roomId";

export async function findAccount(db: D1Database, key: AccountKey): Promise<StoredAccount | null> {
  const statement =
    "id" in key
      ? db.prepare(`SELECT ${ACCOUNT_COLUMNS} FROM accounts WHERE id = ?`).bind(key.id)
      : db
          .prepare(`SELECT ${ACCOUNT_COLUMNS} FROM accounts WHERE token_hash = ?`)
          .bind(await sha256Hex(key.token));
  const row = await statement.first();
  return row === null ? null : v.parse(ACCOUNT_ROW_SCHEMA, row);
}
