import type { AccountId } from "../shared/AccountId";
import { COUNT_UNFINISHED_MATCHES } from "./COUNT_UNFINISHED_MATCHES";
import { MOST_UNFINISHED_MATCHES } from "./MOST_UNFINISHED_MATCHES";

export async function hasMostUnfinishedMatches(
  db: D1Database,
  account: AccountId,
): Promise<boolean> {
  const isAtLimit = await db
    .prepare(`SELECT (${COUNT_UNFINISHED_MATCHES}) >= ${MOST_UNFINISHED_MATCHES} AS isAtLimit`)
    .bind(account)
    .first("isAtLimit");
  return isAtLimit === 1;
}
