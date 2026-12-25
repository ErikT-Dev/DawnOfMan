import type { ReasonCode } from "../shared/ReasonCode";
import type { SiteReply } from "../shared/SiteReply";
import type { AccountId } from "../shared/AccountId";
import { accountsIn } from "./accountsIn";
import { findAccount } from "./findAccount";
import { findRoom } from "./findRoom";
import { hasUnfinishedMatch } from "./hasUnfinishedMatch";
import { rejectedMessage } from "./rejectedMessage";
import { siteViewMessage } from "./siteViewMessage";
import { siteViewOf } from "./siteViewOf";
import type { StoredAccount } from "./StoredAccount";
import type { StoredRoom } from "./StoredRoom";

function refusalWithoutMatch(account: AccountId, room: StoredRoom | null): ReasonCode {
  const hasPlayed = accountsIn({ players: room?.matchPlayers ?? [] }).includes(account);
  return hasPlayed && room?.state !== "ended" ? "not_a_player" : "room_not_found";
}

export async function leaveMatch(
  env: Env,
  account: StoredAccount,
  code: string,
): Promise<SiteReply> {
  const { id } = account;
  const room = await findRoom(env.DB, { code });
  if (room === null || !(await hasUnfinishedMatch(env.DB, id, room.id))) {
    return rejectedMessage(null, refusalWithoutMatch(id, room));
  }
  const refusal = await env.ROOMS.getByName(room.id).leaveMatch([id]);
  if (refusal !== null) {
    return rejectedMessage(null, refusal);
  }
  const current = (await findAccount(env.DB, id)) ?? account;
  return siteViewMessage(await siteViewOf(env.DB, current));
}
