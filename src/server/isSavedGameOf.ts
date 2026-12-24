import type { AccountId } from "./AccountId";
import { isContinuing } from "./isContinuing";
import type { StoredRoom } from "./StoredRoom";

const FIND_UNFINISHED_MATCH = `SELECT 1 AS isUnfinished FROM unfinished_matches
WHERE account_id = ?1 AND room_id = ?2`;

export async function isSavedGameOf(
  db: D1Database,
  account: AccountId,
  room: StoredRoom,
): Promise<boolean> {
  if (room.state !== "saved" && !isContinuing(room)) {
    return false;
  }
  return (await db.prepare(FIND_UNFINISHED_MATCH).bind(account, room.id).first()) !== null;
}
