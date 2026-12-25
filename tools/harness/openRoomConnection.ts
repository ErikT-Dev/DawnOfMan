import type { TestHarness } from "wrangler";
import { openSiteSocket } from "./openSiteSocket.ts";
import type { SiteAccount } from "./SiteAccount.ts";
import type { RoomConnection } from "./RoomConnection.ts";

export async function openRoomConnection(
  server: TestHarness,
  code: string,
  account: Pick<SiteAccount, "token" | "cookie">,
  tab: number,
): Promise<RoomConnection> {
  return { ...(await openSiteSocket(server, `/api/rooms/${code}/connect`, account)), code, tab };
}
