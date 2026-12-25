import type { TestHarness } from "wrangler";
import * as v from "valibot";
import { actionsTodayIn } from "../../src/server/actionsTodayIn.ts";
import { countActionsTodayOf } from "../../src/server/countActionsTodayOf.ts";
import { NO_DAY_ACTIONS } from "../../src/server/NO_DAY_ACTIONS.ts";
import { ACCOUNT_ID_SCHEMA } from "../../src/shared/ACCOUNT_ID_SCHEMA.ts";
import { queryRows } from "./queryRows.ts";
import { readSavedMatch } from "./readSavedMatch.ts";

const FIND_ACTIONS = `SELECT accounts.id AS account, (${countActionsTodayOf("accounts.id")}) AS noted,
(SELECT id FROM rooms WHERE id = accounts.room_id AND state = 'running') AS runningRoom
FROM accounts WHERE username = ?1`;

const ACTIONS_SCHEMA = v.object({
  account: ACCOUNT_ID_SCHEMA,
  noted: v.number(),
  runningRoom: v.nullable(v.string()),
});

export async function actionsTodayOf(server: TestHarness, name: string): Promise<number> {
  const now = Date.now();
  const [row] = await queryRows(server, FIND_ACTIONS, name, now);
  const { account, noted, runningRoom } = v.parse(ACTIONS_SCHEMA, row);
  if (runningRoom === null) {
    return noted;
  }
  const { dayActions = NO_DAY_ACTIONS } = await readSavedMatch(server, runningRoom);
  return Math.max(noted, actionsTodayIn(dayActions, account, now));
}
