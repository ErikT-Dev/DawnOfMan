import type { AccountId } from "../shared/AccountId";
import { REJOIN_WAIT_MS } from "./REJOIN_WAIT_MS";

const FIND_REJOIN_WAIT = `SELECT removed_at FROM rejoin_waits
WHERE room_id = ?1 AND account_id = ?2 AND removed_at > ?3`;

export async function hasRejoinWait(
  db: D1Database,
  account: AccountId,
  roomId: string,
): Promise<boolean> {
  const wait = await db
    .prepare(FIND_REJOIN_WAIT)
    .bind(roomId, account, Date.now() - REJOIN_WAIT_MS)
    .first();
  return wait !== null;
}
