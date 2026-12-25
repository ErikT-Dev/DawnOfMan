import type { DeleteAccountIntent } from "../shared/DeleteAccountIntent";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { SiteReply } from "../shared/SiteReply";
import { closeRoomConnections } from "./closeRoomConnections";
import { deleteAccounts } from "./deleteAccounts";
import { findAccount } from "./findAccount";
import { leaveEveryMatch } from "./leaveEveryMatch";
import { mayTryPassword } from "./mayTryPassword";
import { oneAccount } from "./oneAccount";
import { refreshPlayersOnline } from "./refreshPlayersOnline";
import { rejectedMessage } from "./rejectedMessage";
import type { StoredAccount } from "./StoredAccount";

const FIND_PASSWORD = "SELECT password_hash FROM accounts WHERE id = ?1";

export async function deleteAccount(
  env: Env,
  account: StoredAccount,
  { password, humanCheck }: DeleteAccountIntent,
): Promise<SiteReply> {
  if (!account.isRegistered) {
    return rejectedMessage(null, "not_registered");
  }
  if (!(await mayTryPassword(env, `account:${account.id}`, humanCheck))) {
    return rejectedMessage(null, "human_check_failed");
  }
  const storedHash = await env.DB.prepare(FIND_PASSWORD)
    .bind(account.id)
    .first<string>("password_hash");
  if (!(await env.PASSWORD_HASHERS.getByName(account.id).matches(password, storedHash))) {
    return rejectedMessage(null, "password_wrong");
  }
  const deleted = oneAccount(account.id);
  await leaveEveryMatch(env, deleted);
  await env.DB.batch([...deleteAccounts(env.DB, deleted)]);
  if ((await findAccount(env.DB, account.id)) !== null) {
    return rejectedMessage(null, "not_saved");
  }
  await closeRoomConnections(env, account);
  await refreshPlayersOnline(env, [account.id]);
  return { type: "logged_out", protocolVersion: PROTOCOL_VERSION };
}
