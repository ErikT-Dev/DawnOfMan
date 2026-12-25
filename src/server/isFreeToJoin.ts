import type { AccountId } from "../shared/AccountId";
import { IS_FREE_TO_JOIN } from "./IS_FREE_TO_JOIN";

export async function isFreeToJoin(db: D1Database, account: AccountId): Promise<boolean> {
  return (
    (await db.prepare(`SELECT ${IS_FREE_TO_JOIN} AS isFree`).bind(account).first("isFree")) === 1
  );
}
