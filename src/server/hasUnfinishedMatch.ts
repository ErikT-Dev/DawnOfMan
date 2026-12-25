import type { AccountId } from "../shared/AccountId";

const FIND_UNFINISHED_MATCH = `SELECT 1 AS isUnfinished FROM unfinished_matches
WHERE account_id = ?1 AND room_id = ?2`;

export async function hasUnfinishedMatch(
  db: D1Database,
  account: AccountId,
  roomId: string,
): Promise<boolean> {
  return (await db.prepare(FIND_UNFINISHED_MATCH).bind(account, roomId).first()) !== null;
}
