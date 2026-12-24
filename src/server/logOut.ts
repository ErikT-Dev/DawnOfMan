import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { SiteReply } from "../shared/SiteReply";
import { closeRoomConnections } from "./closeRoomConnections";
import { leaveUnlessPlaying } from "./leaveUnlessPlaying";
import { oneAccount } from "./oneAccount";
import { refreshPlayersOnline } from "./refreshPlayersOnline";
import type { StoredLogin } from "./StoredLogin";

const RETIRE_GUEST = `UPDATE accounts SET token_hash = lower(hex(randomblob(32))),
last_used_at = (SELECT last_used_at FROM logins WHERE token_hash = ?2)
WHERE id = ?1 AND EXISTS (SELECT 1 FROM logins WHERE token_hash = ?2)`;

const END_LOGIN = "DELETE FROM logins WHERE token_hash = ?1";

export async function logOut(env: Env, login: StoredLogin): Promise<SiteReply> {
  const { account, token, tokenHash } = login;
  const endLogin = env.DB.prepare(END_LOGIN).bind(tokenHash);
  await env.DB.batch(
    account.isRegistered
      ? [endLogin]
      : [
          env.DB.prepare(RETIRE_GUEST).bind(account.id, tokenHash),
          endLogin,
          ...leaveUnlessPlaying(env.DB, oneAccount(account.id)),
        ],
  );
  await closeRoomConnections(env, account, token);
  await refreshPlayersOnline(env, [account.id]);
  return { type: "logged_out", protocolVersion: PROTOCOL_VERSION };
}
