import { MAINTENANCE_PATH } from "../shared/MAINTENANCE_PATH";
import type { MaintenanceSwitch } from "../shared/MaintenanceSwitch";
import { parseMaintenanceState } from "../shared/parseMaintenanceState";
import type { MaintenanceAnswer } from "./MaintenanceAnswer";
import type { MaintenanceFetch } from "./MaintenanceFetch";

const NOT_FOUND = 404;

export async function requestMaintenance(
  fetchSite: MaintenanceFetch,
  secret: string,
  wanted: MaintenanceSwitch | null,
): Promise<MaintenanceAnswer> {
  const headers = { Authorization: `Bearer ${secret}` };
  try {
    const response = await fetchSite(
      MAINTENANCE_PATH,
      wanted === null
        ? { method: "GET", headers }
        : { method: "POST", headers, body: JSON.stringify(wanted) },
    );
    if (response.status === NOT_FOUND) {
      return { ok: false, error: "wrong_secret" };
    }
    const state = parseMaintenanceState(await response.text());
    return state === null ? { ok: false, error: "unreachable" } : { ok: true, value: state };
  } catch {
    return { ok: false, error: "unreachable" };
  }
}
