import { accountNamed } from "./accountNamed.ts";
import { forgetConnection } from "./forgetConnection.ts";
import type { SiteContext } from "./SiteContext.ts";

export async function disconnectAccount(context: SiteContext, name: string): Promise<void> {
  const account = accountNamed(context, name);
  const { connection } = account;
  if (connection === null) {
    throw new Error(`${name} has no connection to close`);
  }
  connection.close();
  await forgetConnection(context, account, connection);
}
