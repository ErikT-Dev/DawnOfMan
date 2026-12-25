import type { ReasonCode } from "../shared/ReasonCode";
import { findMatchLimit } from "./findMatchLimit";
import { isFreeToJoin } from "./isFreeToJoin";
import type { StoredAccount } from "./StoredAccount";

export async function findBusyRejection(
  env: Env,
  account: StoredAccount,
): Promise<ReasonCode | null> {
  const limit = await findMatchLimit(env, account.id);
  if (limit !== null) {
    return limit;
  }
  return (await isFreeToJoin(env.DB, account.id)) ? null : "already_busy";
}
