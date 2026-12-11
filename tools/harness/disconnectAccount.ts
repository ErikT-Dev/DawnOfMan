import { accountNamed } from "./accountNamed.ts";
import { chatTextsIn } from "./chatTextsIn.ts";
import { keepAccount } from "./keepAccount.ts";
import type { SiteContext } from "./SiteContext.ts";
import { waitUntilClosedOnServer } from "./waitUntilClosedOnServer.ts";

export async function disconnectAccount(context: SiteContext, name: string): Promise<void> {
  const account = accountNamed(context, name);
  const { connection } = account;
  if (connection === null) {
    throw new Error(`${name} has no connection to close`);
  }
  connection.close();
  await waitUntilClosedOnServer(context, name, connection.code);
  const received = connection.messages().slice(account.deliveredFrom);
  keepAccount(context, {
    ...account,
    connection: null,
    deliveredFrom: 0,
    delivered: [...account.delivered, ...chatTextsIn(received)],
  });
}
