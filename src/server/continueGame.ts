import type { ReasonCode } from "../shared/ReasonCode";
import type { SiteReply } from "../shared/SiteReply";
import type { AccountId } from "../shared/AccountId";
import { enterSavedGame } from "./enterSavedGame";
import { findRoom } from "./findRoom";
import { hasRejoinWait } from "./hasRejoinWait";
import { isActionLimitReached } from "./isActionLimitReached";
import { isBot } from "./isBot";
import { isFreeToJoin } from "./isFreeToJoin";
import { isSavedGameOf } from "./isSavedGameOf";
import { refreshLeftRoom } from "./refreshLeftRoom";
import { refreshRoom } from "./refreshRoom";
import { rejectedMessage } from "./rejectedMessage";
import { siteViewMessage } from "./siteViewMessage";
import { siteViewOf } from "./siteViewOf";
import type { StoredAccount } from "./StoredAccount";
import type { StoredRoom } from "./StoredRoom";

async function findContinueRejection(
  env: Env,
  account: AccountId,
  room: StoredRoom | null,
): Promise<ReasonCode | null> {
  const db = env.DB;
  if (room === null || !(await isSavedGameOf(db, account, room))) {
    return "room_not_found";
  }
  const isTestMatch = room.matchPlayers?.some((player) => isBot(player.account)) === true;
  if (!isTestMatch && (await isActionLimitReached(env, account))) {
    return "daily_limit_reached";
  }
  if (!(await isFreeToJoin(db, account))) {
    return "already_busy";
  }
  return (await hasRejoinWait(db, account, room.id)) ? "rejoin_wait" : null;
}

export async function continueGame(
  env: Env,
  account: StoredAccount,
  code: string,
): Promise<SiteReply> {
  const db = env.DB;
  const room = await findRoom(db, { code });
  const rejection = await findContinueRejection(env, account.id, room);
  if (rejection !== null || room === null) {
    return rejectedMessage(null, rejection ?? "room_not_found");
  }
  if (!(await enterSavedGame(db, account.id, room.id))) {
    await refreshRoom(env, room.id);
    const reason = await findContinueRejection(env, account.id, await findRoom(db, { code }));
    return rejectedMessage(null, reason ?? "room_not_found");
  }
  await refreshRoom(env, room.id);
  await refreshLeftRoom(env, account);
  const view = await siteViewOf(db, { ...account, roomId: room.id });
  return view.room === null ? rejectedMessage(null, "room_not_found") : siteViewMessage(view);
}
