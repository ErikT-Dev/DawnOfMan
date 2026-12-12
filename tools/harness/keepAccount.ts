import type { SiteAccount } from "./SiteAccount.ts";
import type { SiteContext } from "./SiteContext.ts";

export function keepAccount(context: SiteContext, account: SiteAccount): void {
  context.accounts.set(account.name, account);
}
