import { SITE_TABS } from "./SITE_TABS.ts";
import type { SiteContext } from "./SiteContext.ts";

export async function publicRoomsForThen(context: SiteContext): Promise<ReadonlyArray<unknown>> {
  const { rooms } = await SITE_TABS.latestList(context.server, "public_rooms");
  return rooms.map(({ code, size, players }) => ({
    code,
    size,
    players: players.map(({ username }) => username),
  }));
}
