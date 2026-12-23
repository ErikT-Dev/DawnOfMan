import { parsePlayersOnlineMessage } from "../../src/shared/parsePlayersOnlineMessage.ts";
import { SITE_TABS } from "./SITE_TABS.ts";
import type { SiteContext } from "./SiteContext.ts";

export async function onlineForThen(context: SiteContext): Promise<ReadonlyArray<unknown>> {
  const message = parsePlayersOnlineMessage(await SITE_TABS.latestList(context.server));
  if (!message.ok) {
    throw new Error(`the list of players online is unreadable: ${message.error}`);
  }
  return message.value.players.map(({ username, icon, status }) => ({
    name: username,
    icon,
    status,
  }));
}
