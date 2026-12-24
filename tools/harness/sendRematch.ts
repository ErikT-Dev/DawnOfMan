import type { RematchIntent } from "../../src/shared/RematchIntent.ts";
import { accountNamed } from "./accountNamed.ts";
import { sendRoomRequest } from "./sendRoomRequest.ts";
import type { SiteContext } from "./SiteContext.ts";

export async function sendRematch(
  context: SiteContext,
  name: string,
  intent: RematchIntent,
): Promise<string> {
  const account = accountNamed(context, name);
  if (account.connection === null) {
    throw new Error(`${name} has no connection to a room for ${intent.type}`);
  }
  return sendRoomRequest(account, account.connection, intent);
}
