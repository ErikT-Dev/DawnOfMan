import type { ReasonCode } from "../shared/ReasonCode";
import { findBusyRejection } from "./findBusyRejection";
import { hasRejoinWait } from "./hasRejoinWait";
import { isContinuing } from "./isContinuing";
import { isOpenRoom } from "./isOpenRoom";
import type { StoredAccount } from "./StoredAccount";
import type { StoredRoom } from "./StoredRoom";

export async function findJoinRejection(
  db: D1Database,
  account: StoredAccount,
  room: StoredRoom | null,
): Promise<ReasonCode | null> {
  const busy = await findBusyRejection(db, account);
  if (busy !== null) {
    return busy;
  }
  if (!isOpenRoom(room) || isContinuing(room)) {
    return "room_not_found";
  }
  if (room.state !== "waiting") {
    return "room_not_waiting";
  }
  if (room.players.length >= room.size) {
    return "room_full";
  }
  return (await hasRejoinWait(db, account.id, room.id)) ? "rejoin_wait" : null;
}
