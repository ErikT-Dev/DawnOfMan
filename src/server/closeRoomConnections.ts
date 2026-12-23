import type { SessionToken } from "../shared/SessionToken";
import { findRoom } from "./findRoom";
import type { StoredAccount } from "./StoredAccount";

export async function closeRoomConnections(
  env: Env,
  { id, roomId }: StoredAccount,
  onlyOf: SessionToken | null = null,
): Promise<void> {
  const room = roomId === null ? null : await findRoom(env.DB, { id: roomId });
  if (room?.state !== "running") {
    return;
  }
  const stub = env.ROOMS.getByName(room.id);
  await (onlyOf === null ? stub.endEveryLogin(id) : stub.endLogin(id, onlyOf));
}
