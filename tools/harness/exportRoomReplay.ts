import * as v from "valibot";
import { SITE_ORIGIN } from "./SITE_ORIGIN.ts";
import { SITE_SECRET } from "./SITE_SECRET.ts";
import type { SiteContext } from "./SiteContext.ts";

const NOT_FOUND = 404;

const REPLAY_SCHEMA = v.object({
  actionLog: v.array(v.object({ action: v.object({ type: v.string() }) })),
});

export async function exportRoomReplay(
  context: SiteContext,
  code: string,
  hasSecret: boolean,
): Promise<string> {
  const response = await context.server.fetch(`${SITE_ORIGIN}/site/room-codes/${code}/replay`, {
    headers: hasSecret ? { Authorization: `Bearer ${SITE_SECRET}` } : {},
  });
  if (response.status === NOT_FOUND) {
    return "room_not_found";
  }
  const { actionLog } = v.parse(REPLAY_SCHEMA, await response.json());
  context.exportedLogs.push(actionLog.map(({ action }) => action.type));
  return "replay_exported";
}
