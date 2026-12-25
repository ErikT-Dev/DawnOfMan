import type { AccountId } from "../shared/AccountId";
import { ACTIONS_PER_DAY } from "./ACTIONS_PER_DAY";
import { countActionsTodayOf } from "./countActionsTodayOf";

const IS_LIMIT_REACHED = `SELECT (${countActionsTodayOf("?1")}) >= ?3 AS isReached`;

export async function isActionLimitReached(db: D1Database, account: AccountId): Promise<boolean> {
  const isReached = await db
    .prepare(IS_LIMIT_REACHED)
    .bind(account, Date.now(), ACTIONS_PER_DAY)
    .first("isReached");
  return isReached === 1;
}
