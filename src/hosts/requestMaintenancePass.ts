import { MAINTENANCE_PASS_PATH } from "../shared/MAINTENANCE_PASS_PATH";
import type { MaintenanceFailure } from "./MaintenanceFailure";
import type { MaintenanceFetch } from "./MaintenanceFetch";

const NOT_FOUND = 404;

export async function requestMaintenancePass(
  fetchSite: MaintenanceFetch,
  secret: string,
): Promise<MaintenanceFailure | null> {
  try {
    const response = await fetchSite(MAINTENANCE_PASS_PATH, {
      method: "POST",
      headers: { Authorization: `Bearer ${secret}` },
    });
    if (response.status === NOT_FOUND) {
      return "wrong_secret";
    }
    return response.ok ? null : "unreachable";
  } catch {
    return "unreachable";
  }
}
