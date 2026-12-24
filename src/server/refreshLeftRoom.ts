import { refreshRoom } from "./refreshRoom";
import type { StoredAccount } from "./StoredAccount";

export async function refreshLeftRoom(env: Env, { roomId }: StoredAccount): Promise<void> {
  if (roomId !== null) {
    await refreshRoom(env, roomId);
  }
}
