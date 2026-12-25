import type { ReasonCode } from "../shared/ReasonCode";
import { findMatchLimit } from "./findMatchLimit";
import { isFreeToJoin } from "./isFreeToJoin";
import type { StoredAccount } from "./StoredAccount";

export async function findBusyRejection(
  db: D1Database,
  account: StoredAccount,
): Promise<ReasonCode | null> {
  const limit = await findMatchLimit(db, account.id);
  if (limit !== null) {
    return limit;
  }
  return (await isFreeToJoin(db, account.id)) ? null : "already_busy";
}
