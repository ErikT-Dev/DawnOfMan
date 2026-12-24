import type { SessionToken } from "../shared/SessionToken";
import type { StoredAccount } from "./StoredAccount";

export async function closeRoomConnections(
  env: Env,
  { id, roomId }: StoredAccount,
  onlyOf: SessionToken | null = null,
): Promise<void> {
  if (roomId === null) {
    return;
  }
  const stub = env.ROOMS.getByName(roomId);
  await (onlyOf === null ? stub.endEveryLogin(id) : stub.endLogin(id, onlyOf));
}
