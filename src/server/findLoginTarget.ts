import * as v from "valibot";
import { ACCOUNT_COLUMNS } from "./ACCOUNT_COLUMNS";
import { ACCOUNT_ROW_SCHEMA } from "./ACCOUNT_ROW_SCHEMA";
import { emailKeyOf } from "./emailKeyOf";
import type { LoginTarget } from "./LoginTarget";

const SELECT_TARGET = `SELECT ${ACCOUNT_COLUMNS}, password_hash AS passwordHash FROM accounts`;

const BY_USERNAME = `${SELECT_TARGET} WHERE username = ?1`;

const BY_EMAIL = `${SELECT_TARGET} WHERE email_key = ?1
ORDER BY email_confirmed DESC, email_entered_at, rowid LIMIT 1`;

const PASSWORD_SCHEMA = v.object({ passwordHash: v.nullable(v.string()) });

export async function findLoginTarget(
  db: D1Database,
  usernameOrEmail: string,
): Promise<LoginTarget | null> {
  const query = usernameOrEmail.includes("@")
    ? db.prepare(BY_EMAIL).bind(emailKeyOf(usernameOrEmail))
    : db.prepare(BY_USERNAME).bind(usernameOrEmail);
  const row = await query.first();
  return row === null
    ? null
    : {
        account: v.parse(ACCOUNT_ROW_SCHEMA, row),
        passwordHash: v.parse(PASSWORD_SCHEMA, row).passwordHash,
      };
}
