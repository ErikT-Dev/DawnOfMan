import { hasMaintenancePass } from "./hasMaintenancePass";
import { hasSiteSecret } from "./hasSiteSecret";

export async function mayUseDuringMaintenance(request: Request, env: Env): Promise<boolean> {
  return (await hasSiteSecret(request, env)) || hasMaintenancePass(request, env);
}
