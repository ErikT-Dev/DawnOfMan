import { deleteChat } from "./deleteChat";
import { freeClosedRoom } from "./freeClosedRoom";
import { ROOM_CLOSED_CODE } from "./ROOM_CLOSED_CODE";

export async function closeOutdatedRoom(ctx: DurableObjectState, env: Env): Promise<void> {
  for (const connection of ctx.getWebSockets()) {
    connection.close(ROOM_CLOSED_CODE, "room_closed");
  }
  deleteChat(ctx.storage.sql);
  const roomId = ctx.id.name;
  if (roomId !== undefined) {
    await freeClosedRoom(env, roomId);
  }
}
