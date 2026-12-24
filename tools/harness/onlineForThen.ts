import { SITE_TABS } from "./SITE_TABS.ts";
import type { SiteContext } from "./SiteContext.ts";

export async function onlineForThen(context: SiteContext): Promise<ReadonlyArray<unknown>> {
  const { players } = await SITE_TABS.latestList(context.server, "players_online");
  return players.map(({ username, icon, status }) => ({ name: username, icon, status }));
}
