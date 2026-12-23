import * as v from "valibot";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { ResetPasswordIntent } from "../shared/ResetPasswordIntent";
import type { SiteReply } from "../shared/SiteReply";
import { ACCOUNT_COLUMNS } from "./ACCOUNT_COLUMNS";
import { ACCOUNT_ROW_SCHEMA } from "./ACCOUNT_ROW_SCHEMA";
import { closeRoomConnections } from "./closeRoomConnections";
import { endOfUtcDay } from "./endOfUtcDay";
import { isValidPassword } from "./isValidPassword";
import { newSessionToken } from "./newSessionToken";
import { refreshPlayersOnline } from "./refreshPlayersOnline";
import { rejectedMessage } from "./rejectedMessage";
import { sha256Hex } from "./sha256Hex";
import { siteViewOf } from "./siteViewOf";

const OPEN_LINK = "email_links WHERE token_hash = ?1 AND kind = 'reset' AND expires_at > ?2";

const ACCOUNT_OF_LINK = `(SELECT account_id FROM ${OPEN_LINK})`;

const FIND_ACCOUNT = `SELECT ${ACCOUNT_COLUMNS} FROM accounts WHERE id = ${ACCOUNT_OF_LINK}`;

const SET_PASSWORD = `UPDATE accounts SET password_hash = ?3 WHERE id = ${ACCOUNT_OF_LINK}`;

const END_LOGINS = `DELETE FROM logins WHERE account_id = ${ACCOUNT_OF_LINK}`;

const START_LOGIN = `INSERT INTO logins (token_hash, account_id, last_used_at)
SELECT ?3, account_id, ?4 FROM ${OPEN_LINK}`;

const CLEAR_FAILURES = `DELETE FROM failed_logins WHERE subject = 'account:' || ${ACCOUNT_OF_LINK}`;

const END_LINK = `DELETE FROM ${OPEN_LINK}`;

export async function resetPassword(
  env: Env,
  { linkToken, password }: ResetPasswordIntent,
): Promise<SiteReply> {
  if (!isValidPassword(password)) {
    return rejectedMessage(null, "password_invalid");
  }
  const { DB } = env;
  const link = [await sha256Hex(linkToken), Date.now()] as const;
  const row = await DB.prepare(FIND_ACCOUNT)
    .bind(...link)
    .first();
  if (row === null) {
    return rejectedMessage(null, "link_expired");
  }
  const account = v.parse(ACCOUNT_ROW_SCHEMA, row);
  const passwordHash = await env.PASSWORD_HASHERS.getByName(account.id).hash(password);
  const token = newSessionToken();
  const [changed] = await DB.batch([
    DB.prepare(SET_PASSWORD).bind(...link, passwordHash),
    DB.prepare(END_LOGINS).bind(...link),
    DB.prepare(START_LOGIN).bind(...link, await sha256Hex(token), endOfUtcDay(Date.now())),
    DB.prepare(CLEAR_FAILURES).bind(...link),
    DB.prepare(END_LINK).bind(...link),
  ]);
  if (changed?.meta.changes === 0) {
    return rejectedMessage(null, "link_expired");
  }
  await closeRoomConnections(env, account);
  await refreshPlayersOnline(env, [account.id]);
  return {
    type: "logged_in",
    protocolVersion: PROTOCOL_VERSION,
    token,
    view: await siteViewOf(DB, account),
  };
}
