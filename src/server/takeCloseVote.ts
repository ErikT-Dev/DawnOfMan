import type { SiteReply } from "../shared/SiteReply";
import type { CloseVoteIntent } from "./CloseVoteIntent";
import { findAccount } from "./findAccount";
import { findOwnRoom } from "./findOwnRoom";
import { rejectedMessage } from "./rejectedMessage";
import { siteViewMessage } from "./siteViewMessage";
import { siteViewOf } from "./siteViewOf";
import type { StoredAccount } from "./StoredAccount";

export async function takeCloseVote(
  env: Env,
  account: StoredAccount,
  intent: CloseVoteIntent,
): Promise<SiteReply> {
  const room = await findOwnRoom(env.DB, account, intent.code);
  const refusal =
    room === null
      ? "not_a_player"
      : await env.ROOMS.getByName(room.id).takeCloseVote(account.id, intent);
  if (refusal !== null) {
    return rejectedMessage(null, refusal);
  }
  const current = (await findAccount(env.DB, account.id)) ?? account;
  return siteViewMessage(await siteViewOf(env.DB, current));
}
