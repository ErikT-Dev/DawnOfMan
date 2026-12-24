import type { AccountId } from "./AccountId";
import { BOT_ACCOUNT_PREFIX } from "./BOT_ACCOUNT_PREFIX";

export function isBot(account: AccountId): boolean {
  return account.startsWith(BOT_ACCOUNT_PREFIX);
}
