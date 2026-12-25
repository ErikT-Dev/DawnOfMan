import * as v from "valibot";
import type { AccountId } from "../shared/AccountId";
import type { DayActions } from "./DayActions";
import { endOfUtcDay } from "./endOfUtcDay";
import { isBot } from "./isBot";
import { NO_DAY_ACTIONS } from "./NO_DAY_ACTIONS";

const FIND_ACTIONS = `SELECT taken.key AS account, MAX(taken.value) AS actions
FROM day_actions AS noted, json_each(noted.actions) AS taken
WHERE noted.day_ends_at > ?1 AND taken.key IN (SELECT value FROM json_each(?2))
GROUP BY taken.key`;

const ACTIONS_SCHEMA = v.array(v.object({ account: v.string(), actions: v.number() }));

export async function readDayActions(
  db: D1Database,
  accounts: ReadonlyArray<AccountId>,
  now: number,
): Promise<DayActions> {
  if (accounts.some(isBot)) {
    return NO_DAY_ACTIONS;
  }
  const { results } = await db.prepare(FIND_ACTIONS).bind(now, JSON.stringify(accounts)).all();
  const taken = v.parse(ACTIONS_SCHEMA, results);
  return {
    dayEndsAt: endOfUtcDay(now),
    actions: Object.fromEntries(taken.map(({ account, actions }) => [account, actions])),
  };
}
