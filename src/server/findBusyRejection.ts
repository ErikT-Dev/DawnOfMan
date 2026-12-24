import * as v from "valibot";
import type { ReasonCode } from "../shared/ReasonCode";
import { COUNT_UNFINISHED_MATCHES } from "./COUNT_UNFINISHED_MATCHES";
import { IS_FREE_TO_JOIN } from "./IS_FREE_TO_JOIN";
import { MOST_UNFINISHED_MATCHES } from "./MOST_UNFINISHED_MATCHES";
import type { StoredAccount } from "./StoredAccount";

const FIND_SITUATION = `SELECT (${COUNT_UNFINISHED_MATCHES}) AS unfinished, ${IS_FREE_TO_JOIN} AS isFree`;

const SITUATION_SCHEMA = v.object({ unfinished: v.number(), isFree: v.number() });

export async function findBusyRejection(
  db: D1Database,
  account: StoredAccount,
): Promise<ReasonCode | null> {
  const { unfinished, isFree } = v.parse(
    SITUATION_SCHEMA,
    await db.prepare(FIND_SITUATION).bind(account.id).first(),
  );
  if (unfinished >= MOST_UNFINISHED_MATCHES) {
    return "too_many_unfinished_matches";
  }
  return isFree === 1 ? null : "already_busy";
}
