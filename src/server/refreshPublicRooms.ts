import { playersOnlineStub } from "./playersOnlineStub";

export async function refreshPublicRooms(env: Env): Promise<void> {
  try {
    await playersOnlineStub(env).refreshPublicRooms();
  } catch (error) {
    console.error("The list of public rooms did not refresh.", error);
  }
}
