import type { MaintenanceSwitch } from "../shared/MaintenanceSwitch";
import { closeOpenRooms } from "./closeOpenRooms";
import { closeTabsForMaintenance } from "./closeTabsForMaintenance";

const SWITCH_ON = "INSERT OR IGNORE INTO maintenance (id, on_since) VALUES (1, ?1)";
const SWITCH_OFF = "DELETE FROM maintenance";

export async function switchMaintenance(
  env: Env,
  { isUnderMaintenance }: MaintenanceSwitch,
): Promise<void> {
  if (!isUnderMaintenance) {
    await env.DB.prepare(SWITCH_OFF).run();
    return;
  }
  await env.DB.prepare(SWITCH_ON).bind(Date.now()).run();
  await closeTabsForMaintenance(env);
  await closeOpenRooms(env);
}
