import { setTimeout as sleep } from "node:timers/promises";
import { forgetRemovedPlayers } from "./forgetRemovedPlayers.ts";
import { moveRoomTimesBack } from "./moveRoomTimesBack.ts";
import { moveSiteTimesBack } from "./moveSiteTimesBack.ts";
import { readRoomRows } from "./readRoomRows.ts";
import { roomIdsToWaitIn } from "./roomIdsToWaitIn.ts";
import type { SiteBindings } from "./SiteBindings.ts";
import type { SiteContext } from "./SiteContext.ts";
import { waitInMatch } from "./waitInMatch.ts";

const MS_PER_SECOND = 1000;
const REALLY_WAITED_MS = 1000;

export async function waitOnSite(context: SiteContext, seconds: number): Promise<void> {
  const { server } = context;
  const reallyWaitedMs = Math.min(REALLY_WAITED_MS, seconds * MS_PER_SECOND);
  const byMs = seconds * MS_PER_SECOND - reallyWaitedMs;
  const env = await server.getWorker<SiteBindings>().getEnv();
  const rooms = await roomIdsToWaitIn(server);
  for (const id of rooms) {
    await env.ROOMS.getByName(id).refresh();
  }
  const timeIsUp = sleep(reallyWaitedMs);
  await moveSiteTimesBack(server, byMs);
  for (const id of rooms) {
    await moveRoomTimesBack(server, id, byMs);
    const [running] = await readRoomRows(server, "id = ?1 AND state = 'running'", id);
    if (running !== undefined) {
      await waitInMatch(context, running, byMs);
    }
  }
  await timeIsUp;
  for (const id of rooms) {
    await env.ROOMS.getByName(id).refresh();
  }
  await forgetRemovedPlayers(context);
}
