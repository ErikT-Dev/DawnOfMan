import type { ReasonCode } from "../shared/ReasonCode";
import { findBusyRejection } from "./findBusyRejection";
import { isOpenRoom } from "./isOpenRoom";
import { REJOIN_WAIT_MS } from "./REJOIN_WAIT_MS";
import type { StoredAccount } from "./StoredAccount";
import type { StoredRoom } from "./StoredRoom";

const FIND_REJOIN_WAIT = `SELECT removed_at FROM rejoin_waits
WHERE room_id = ?1 AND account_id = ?2 AND removed_at > ?3`;

export async function findJoinRejection(
  db: D1Database,
  account: StoredAccount,
  room: StoredRoom | null,
): Promise<ReasonCode | null> {
  const busy = await findBusyRejection(db, account);
  if (busy !== null) {
    return busy;
  }
  if (!isOpenRoom(room)) {
    return "room_not_found";
  }
  if (room.state !== "waiting") {
    return "room_not_waiting";
  }
  if (room.players.length >= room.size) {
    return "room_full";
  }
  const wait = await db
    .prepare(FIND_REJOIN_WAIT)
    .bind(room.id, account.id, Date.now() - REJOIN_WAIT_MS)
    .first();
  return wait === null ? null : "rejoin_wait";
}
