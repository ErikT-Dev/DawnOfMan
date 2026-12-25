import type { ReasonCode } from "../shared/ReasonCode";
import type { SetRoomSizeIntent } from "../shared/SetRoomSizeIntent";
import type { SiteReply } from "../shared/SiteReply";
import { findAccount } from "./findAccount";
import { findOwnRoom } from "./findOwnRoom";
import { isContinuing } from "./isContinuing";
import { refreshRoom } from "./refreshRoom";
import { rejectedMessage } from "./rejectedMessage";
import { siteViewMessage } from "./siteViewMessage";
import { siteViewOf } from "./siteViewOf";
import type { StoredAccount } from "./StoredAccount";
import type { StoredRoom } from "./StoredRoom";

const CHANGE_SIZE = `UPDATE rooms SET size = ?3, accepted = '[]',
asked_at = CASE WHEN json_array_length(players) = ?3 THEN ?4 END
WHERE id = ?1 AND state = 'waiting' AND size <> ?3 AND json_array_length(players) <= ?3
AND players ->> '$[0].account' = ?2`;

function sizeRejection(
  account: StoredAccount,
  room: StoredRoom | null,
  size: number,
): ReasonCode | null {
  if (room === null) {
    return "not_in_room";
  }
  if (room.state !== "waiting") {
    return "room_not_waiting";
  }
  if (isContinuing(room) || room.players[0]?.account !== account.id) {
    return "not_room_owner";
  }
  return size < room.players.length ? "room_too_small" : null;
}

export async function setRoomSize(
  env: Env,
  account: StoredAccount,
  { code, size }: SetRoomSizeIntent,
): Promise<SiteReply> {
  const db = env.DB;
  const room = await findOwnRoom(db, account, code);
  const rejection = sizeRejection(account, room, size);
  if (rejection !== null || room === null) {
    return rejectedMessage(null, rejection ?? "not_in_room");
  }
  const changed = await db.prepare(CHANGE_SIZE).bind(room.id, account.id, size, Date.now()).run();
  if (changed.meta.changes > 0) {
    await refreshRoom(env, room.id);
    return siteViewMessage(await siteViewOf(db, account));
  }
  const current = (await findAccount(db, account.id)) ?? { ...account, roomId: null };
  const reason = sizeRejection(current, await findOwnRoom(db, current, code), size);
  return reason === null
    ? siteViewMessage(await siteViewOf(db, current))
    : rejectedMessage(null, reason);
}
