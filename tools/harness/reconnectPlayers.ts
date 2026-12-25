import { connectAccount } from "./connectAccount.ts";
import { keepAccount } from "./keepAccount.ts";
import type { SiteContext } from "./SiteContext.ts";
import { withoutConnection } from "./withoutConnection.ts";

export async function reconnectPlayers(context: SiteContext, code: string): Promise<void> {
  for (const account of [...context.accounts.values()]) {
    const { connection, name } = account;
    if (connection?.code === code) {
      keepAccount(context, withoutConnection(account, connection));
      await connectAccount(context, name, connection.tab);
    }
  }
}
