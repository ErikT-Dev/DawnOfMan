import * as v from "valibot";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import type { SessionToken } from "../shared/SessionToken";
import { ACCOUNT_COLUMNS } from "./ACCOUNT_COLUMNS";
import { ACCOUNT_ROW_SCHEMA } from "./ACCOUNT_ROW_SCHEMA";
import { endOfUtcDay } from "./endOfUtcDay";
import { LOGIN_LASTS_MS } from "./LOGIN_LASTS_MS";
import { recordMissingLogins } from "./recordMissingLogins";
import { sha256Hex } from "./sha256Hex";
import type { StoredLogin } from "./StoredLogin";

const FIND_LOGIN = `SELECT ${ACCOUNT_COLUMNS}, logins.last_used_at AS lastUsedAt
FROM logins JOIN accounts ON accounts.id = logins.account_id
WHERE logins.token_hash = ?1`;

const NOTE_USE = "UPDATE logins SET last_used_at = ?1 WHERE token_hash = ?2 AND last_used_at < ?1";

const LAST_USE_SCHEMA = v.object({ lastUsedAt: v.number() });

async function findLoginRow(
  db: D1Database,
  tokenHash: string,
): Promise<Readonly<Record<string, unknown>> | null> {
  const find = db.prepare(FIND_LOGIN).bind(tokenHash);
  const row = await find.first();
  if (row !== null) {
    return row;
  }
  await db.batch([...recordMissingLogins(db)]);
  return find.first();
}

export async function findLogin(
  db: D1Database,
  token: SessionToken | null,
  now: number,
): Promise<Result<StoredLogin, ReasonCode>> {
  if (token === null) {
    return { ok: false, error: "not_logged_in" };
  }
  const tokenHash = await sha256Hex(token);
  const row = await findLoginRow(db, tokenHash);
  if (row === null) {
    return { ok: false, error: "invalid_token" };
  }
  const { lastUsedAt } = v.parse(LAST_USE_SCHEMA, row);
  if (lastUsedAt <= now - LOGIN_LASTS_MS) {
    return { ok: false, error: "not_logged_in" };
  }
  const usedUntil = endOfUtcDay(now);
  if (lastUsedAt < usedUntil) {
    await db.prepare(NOTE_USE).bind(usedUntil, tokenHash).run();
  }
  return { ok: true, value: { token, tokenHash, account: v.parse(ACCOUNT_ROW_SCHEMA, row) } };
}
