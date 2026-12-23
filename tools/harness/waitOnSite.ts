import { forgetRemovedPlayers } from "./forgetRemovedPlayers.ts";
import { moveRoomTimesBack } from "./moveRoomTimesBack.ts";
import { moveSiteTimesBack } from "./moveSiteTimesBack.ts";
import { readRoomRows } from "./readRoomRows.ts";
import type { SiteBindings } from "./SiteBindings.ts";
import type { SiteContext } from "./SiteContext.ts";

const MS_PER_SECOND = 1000;

export async function waitOnSite(context: SiteContext, seconds: number): Promise<void> {
  const { server } = context;
  const env = await server.getWorker<SiteBindings>().getEnv();
  const rooms = await readRoomRows(server, "state <> 'saved'");
  for (const { id } of rooms) {
    await env.ROOMS.getByName(id).refresh();
  }
  await moveSiteTimesBack(server, seconds);
  for (const { id } of rooms) {
    await moveRoomTimesBack(server, id, seconds * MS_PER_SECOND);
    await env.ROOMS.getByName(id).refresh();
  }
  await forgetRemovedPlayers(context);
}
