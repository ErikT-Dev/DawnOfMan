import type { TestHarness } from "wrangler";
import { openSiteSocket } from "./openSiteSocket.ts";
import type { RoomConnection } from "./RoomConnection.ts";

export async function openRoomConnection(
  server: TestHarness,
  code: string,
  token: string,
  tab: number,
): Promise<RoomConnection> {
  return { ...(await openSiteSocket(server, `/api/rooms/${code}/connect`, token)), code, tab };
}
