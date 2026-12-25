import { moveMatchClockBack } from "./moveMatchClockBack.ts";
import { reconnectPlayers } from "./reconnectPlayers.ts";
import { restartRoom } from "./restartRoom.ts";
import type { SiteContext } from "./SiteContext.ts";

type RunningRoom = { readonly id: string; readonly code: string };

export async function waitInMatch(
  context: SiteContext,
  { id, code }: RunningRoom,
  byMs: number,
): Promise<void> {
  await moveMatchClockBack(context.server, id, byMs);
  await restartRoom(context.server, id);
  await reconnectPlayers(context, code);
}
