import type { ReasonCode } from "../shared/ReasonCode";
import { COUNT_UNFINISHED_MATCHES } from "./COUNT_UNFINISHED_MATCHES";
import { MOST_UNFINISHED_MATCHES } from "./MOST_UNFINISHED_MATCHES";
import type { StoredAccount } from "./StoredAccount";

export async function findBusyRejection(
  db: D1Database,
  account: StoredAccount,
): Promise<ReasonCode | null> {
  const unfinished = await db
    .prepare(`SELECT (${COUNT_UNFINISHED_MATCHES}) AS unfinished`)
    .bind(account.id)
    .first<number>("unfinished");
  if ((unfinished ?? 0) >= MOST_UNFINISHED_MATCHES) {
    return "too_many_unfinished_matches";
  }
  return account.roomId === null ? null : "already_busy";
}
