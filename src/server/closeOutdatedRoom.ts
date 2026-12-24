import { deleteChat } from "./deleteChat";
import { forgetMatch } from "./forgetMatch";
import { freeClosedRoom } from "./freeClosedRoom";
import { RETRY_PAUSE_MS } from "./RETRY_PAUSE_MS";
import { ROOM_CLOSED_CODE } from "./ROOM_CLOSED_CODE";
import { setAlarmTo } from "./setAlarmTo";

export async function closeOutdatedRoom(ctx: DurableObjectState, env: Env): Promise<boolean> {
  for (const connection of ctx.getWebSockets()) {
    connection.close(ROOM_CLOSED_CODE, "room_closed");
  }
  deleteChat(ctx.storage.sql);
  await setAlarmTo(ctx.storage, Date.now() + RETRY_PAUSE_MS);
  const roomId = ctx.id.name;
  if (roomId === undefined) {
    return false;
  }
  try {
    await freeClosedRoom(env, roomId);
  } catch (error) {
    console.error("An outdated room could not free its players.", error);
    return false;
  }
  forgetMatch(ctx.storage.sql);
  return true;
}
