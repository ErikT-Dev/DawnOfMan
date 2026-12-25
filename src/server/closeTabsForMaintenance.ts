import { playersOnlineStub } from "./playersOnlineStub";

export async function closeTabsForMaintenance(env: Env): Promise<void> {
  try {
    await playersOnlineStub(env).closeForMaintenance();
  } catch (error) {
    console.error("The open pages were not told about the maintenance.", error);
  }
}
