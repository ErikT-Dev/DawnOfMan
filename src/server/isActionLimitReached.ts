import type { AccountId } from "../shared/AccountId";
import { actionsPerDayOf } from "./actionsPerDayOf";
import { countActionsTodayOf } from "./countActionsTodayOf";

const IS_LIMIT_REACHED = `SELECT (${countActionsTodayOf("?1")}) >= ?3 AS isReached`;

export async function isActionLimitReached(env: Env, account: AccountId): Promise<boolean> {
  const isReached = await env.DB.prepare(IS_LIMIT_REACHED)
    .bind(account, Date.now(), actionsPerDayOf(env))
    .first("isReached");
  return isReached === 1;
}
