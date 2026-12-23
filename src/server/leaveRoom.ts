import type { SiteReply } from "../shared/SiteReply";
import { findAccount } from "./findAccount";
import { findOwnRoom } from "./findOwnRoom";
import { leaveWaitingRoom } from "./leaveWaitingRoom";
import { rejectedMessage } from "./rejectedMessage";
import { siteViewMessage } from "./siteViewMessage";
import { siteViewOf } from "./siteViewOf";
import type { StoredAccount } from "./StoredAccount";

const PLAYER_STILL_IN_ROOM = `SELECT id FROM accounts
WHERE id = ?1 ->> 'account' AND room_id = ?1 ->> 'room'`;

export async function leaveRoom(
  db: D1Database,
  account: StoredAccount,
  code: string,
): Promise<SiteReply> {
  const room = await findOwnRoom(db, account, code);
  if (room === null) {
    return rejectedMessage(null, "not_in_room");
  }
  if (room.state !== "waiting") {
    return rejectedMessage(null, "room_not_waiting");
  }
  const [freed] = await db.batch([
    ...leaveWaitingRoom(db, {
      query: PLAYER_STILL_IN_ROOM,
      value: JSON.stringify({ account: account.id, room: room.id }),
    }),
  ]);
  if ((freed?.meta.changes ?? 0) > 0) {
    return siteViewMessage(await siteViewOf(db, { ...account, roomId: null }));
  }
  const current = await findAccount(db, account.id);
  return rejectedMessage(null, current?.roomId === room.id ? "room_not_waiting" : "not_in_room");
}
