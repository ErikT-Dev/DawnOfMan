import * as v from "valibot";
import type { AccountId } from "../shared/AccountId";
import type { ReasonCode } from "../shared/ReasonCode";
import { ACTIONS_PER_DAY } from "./ACTIONS_PER_DAY";
import { countActionsTodayOf } from "./countActionsTodayOf";
import { COUNT_UNFINISHED_MATCHES } from "./COUNT_UNFINISHED_MATCHES";
import { countStartsTodayOf } from "./countStartsTodayOf";
import { MATCH_STARTS_PER_DAY } from "./MATCH_STARTS_PER_DAY";
import { MOST_UNFINISHED_MATCHES } from "./MOST_UNFINISHED_MATCHES";

const COUNT_MATCHES = `SELECT (${COUNT_UNFINISHED_MATCHES}) AS unfinished,
(${countStartsTodayOf("?1")}) AS startsToday,
(${countActionsTodayOf("?1")}) AS actionsToday`;

const MATCHES_SCHEMA = v.object({
  unfinished: v.number(),
  startsToday: v.number(),
  actionsToday: v.number(),
});

export async function findMatchLimit(
  db: D1Database,
  account: AccountId,
): Promise<ReasonCode | null> {
  const { unfinished, startsToday, actionsToday } = v.parse(
    MATCHES_SCHEMA,
    await db.prepare(COUNT_MATCHES).bind(account, Date.now()).first(),
  );
  if (unfinished >= MOST_UNFINISHED_MATCHES) {
    return "too_many_unfinished_matches";
  }
  if (actionsToday >= ACTIONS_PER_DAY) {
    return "daily_limit_reached";
  }
  return startsToday >= MATCH_STARTS_PER_DAY ? "match_start_limit" : null;
}
