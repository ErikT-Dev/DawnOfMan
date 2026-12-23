import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { SiteReply } from "../shared/SiteReply";
import { findRoom } from "./findRoom";
import { leaveWaitingRoom } from "./leaveWaitingRoom";
import type { StoredLogin } from "./StoredLogin";

const RETIRE_GUEST = `UPDATE accounts SET token_hash = lower(hex(randomblob(32))),
last_used_at = (SELECT last_used_at FROM logins WHERE token_hash = ?2)
WHERE id = ?1 AND EXISTS (SELECT 1 FROM logins WHERE token_hash = ?2)`;

const END_LOGIN = "DELETE FROM logins WHERE token_hash = ?1";

async function closeRoomConnections(env: Env, { account, token }: StoredLogin): Promise<void> {
  const room = account.roomId === null ? null : await findRoom(env.DB, { id: account.roomId });
  if (room?.state === "running") {
    await env.ROOMS.getByName(room.id).endLogin(account.id, token);
  }
}

export async function logOut(env: Env, login: StoredLogin): Promise<SiteReply> {
  const { account, tokenHash } = login;
  const endLogin = env.DB.prepare(END_LOGIN).bind(tokenHash);
  await env.DB.batch(
    account.isRegistered
      ? [endLogin]
      : [
          env.DB.prepare(RETIRE_GUEST).bind(account.id, tokenHash),
          endLogin,
          ...leaveWaitingRoom(env.DB, account.id),
        ],
  );
  await closeRoomConnections(env, login);
  return { type: "logged_out", protocolVersion: PROTOCOL_VERSION };
}
