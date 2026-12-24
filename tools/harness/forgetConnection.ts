import { keepAccount } from "./keepAccount.ts";
import type { RoomConnection } from "./RoomConnection.ts";
import type { SiteAccount } from "./SiteAccount.ts";
import type { SiteContext } from "./SiteContext.ts";
import { waitUntilClosedOnServer } from "./waitUntilClosedOnServer.ts";
import { withoutConnection } from "./withoutConnection.ts";

export async function forgetConnection(
  context: SiteContext,
  account: SiteAccount,
  connection: RoomConnection,
): Promise<void> {
  await waitUntilClosedOnServer(context, account.name, connection.code);
  keepAccount(context, withoutConnection(account, connection));
}
