import type { SiteAccount } from "./SiteAccount.ts";
import type { SiteContext } from "./SiteContext.ts";

export function accountNamed(context: SiteContext, name: string): SiteAccount {
  return (
    context.accounts.get(name) ?? {
      name,
      token: null,
      cookie: null,
      connection: null,
      deliveredFrom: 0,
      delivered: [],
    }
  );
}
