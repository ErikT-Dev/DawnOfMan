import { chatTextsIn } from "./chatTextsIn.ts";
import { keepAccount } from "./keepAccount.ts";
import type { RoomConnection } from "./RoomConnection.ts";
import type { SiteAccount } from "./SiteAccount.ts";
import type { SiteContext } from "./SiteContext.ts";
import { waitUntilClosedOnServer } from "./waitUntilClosedOnServer.ts";

export async function forgetConnection(
  context: SiteContext,
  account: SiteAccount,
  connection: RoomConnection,
): Promise<void> {
  await waitUntilClosedOnServer(context, account.name, connection.code);
  const received = connection.messages().slice(account.deliveredFrom);
  keepAccount(context, {
    ...account,
    connection: null,
    deliveredFrom: 0,
    delivered: [...account.delivered, ...chatTextsIn(received)],
  });
}
