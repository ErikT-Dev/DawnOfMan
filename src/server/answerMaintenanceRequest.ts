import { MAINTENANCE_PATH } from "../shared/MAINTENANCE_PATH";
import { parseMaintenanceSwitch } from "../shared/parseMaintenanceSwitch";
import { hasSiteSecret } from "./hasSiteSecret";
import { notFound } from "./notFound";
import { readMaintenanceState } from "./readMaintenanceState";
import { rejectedMessage } from "./rejectedMessage";
import { siteReplyResponse } from "./siteReplyResponse";
import { switchMaintenance } from "./switchMaintenance";

export async function answerMaintenanceRequest(
  request: Request,
  env: Env,
): Promise<Response | null> {
  const { method, url } = request;
  if (new URL(url).pathname !== MAINTENANCE_PATH || !["GET", "POST"].includes(method)) {
    return null;
  }
  if (!(await hasSiteSecret(request, env))) {
    return notFound();
  }
  if (method === "POST") {
    const wanted = parseMaintenanceSwitch(await request.text());
    if (!wanted.ok) {
      return siteReplyResponse(rejectedMessage(null, wanted.error));
    }
    await switchMaintenance(env, wanted.value);
  }
  return Response.json(await readMaintenanceState(env.DB));
}
