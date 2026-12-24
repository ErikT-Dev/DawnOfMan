import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { SiteReply } from "../shared/SiteReply";
import { closeRoomConnections } from "./closeRoomConnections";
import { leaveEveryMatch } from "./leaveEveryMatch";
import { leaveUnlessPlaying } from "./leaveUnlessPlaying";
import { oneAccount } from "./oneAccount";
import { onlyWithoutMatch } from "./onlyWithoutMatch";
import { refreshPlayersOnline } from "./refreshPlayersOnline";
import { rejectedMessage } from "./rejectedMessage";
import type { StoredLogin } from "./StoredLogin";

const END_LOGIN = "DELETE FROM logins WHERE token_hash = ?1";

const FIND_LOGIN = "SELECT 1 AS isLoggedIn FROM logins WHERE token_hash = ?1";

async function retireGuest({ DB: db }: Env, { account, tokenHash }: StoredLogin): Promise<boolean> {
  const guest = onlyWithoutMatch(oneAccount(account.id));
  const retire = `UPDATE accounts SET token_hash = lower(hex(randomblob(32))),
last_used_at = (SELECT last_used_at FROM logins WHERE token_hash = ?2)
WHERE id IN (${guest.query}) AND EXISTS (SELECT 1 FROM logins WHERE token_hash = ?2)`;
  const endLogin = `DELETE FROM logins WHERE token_hash = ?2 AND account_id IN (${guest.query})`;
  await db.batch([
    db.prepare(retire).bind(guest.value, tokenHash),
    db.prepare(endLogin).bind(guest.value, tokenHash),
    ...leaveUnlessPlaying(db, guest),
  ]);
  return (await db.prepare(FIND_LOGIN).bind(tokenHash).first()) === null;
}

export async function logOut(env: Env, login: StoredLogin): Promise<SiteReply> {
  const { account, token, tokenHash } = login;
  if (account.isRegistered) {
    await env.DB.prepare(END_LOGIN).bind(tokenHash).run();
  } else {
    await leaveEveryMatch(env, oneAccount(account.id));
    if (!(await retireGuest(env, login))) {
      return rejectedMessage(null, "not_saved");
    }
  }
  await closeRoomConnections(env, account, token);
  await refreshPlayersOnline(env, [account.id]);
  return { type: "logged_out", protocolVersion: PROTOCOL_VERSION };
}
