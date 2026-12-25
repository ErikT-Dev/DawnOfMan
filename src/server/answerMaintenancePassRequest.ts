import { MAINTENANCE_PASS_PATH } from "../shared/MAINTENANCE_PASS_PATH";
import { hasSiteSecret } from "./hasSiteSecret";
import { hexOf } from "./hexOf";
import { MAINTENANCE_PASS_COOKIE } from "./MAINTENANCE_PASS_COOKIE";
import { maintenancePassKey } from "./maintenancePassKey";
import { maintenancePassText } from "./maintenancePassText";
import { notFound } from "./notFound";

const PASS_LASTS_SECONDS = 12 * 60 * 60;

export async function answerMaintenancePassRequest(
  request: Request,
  env: Env,
): Promise<Response | null> {
  if (new URL(request.url).pathname !== MAINTENANCE_PASS_PATH || request.method !== "POST") {
    return null;
  }
  const key = (await hasSiteSecret(request, env)) ? await maintenancePassKey(env) : null;
  if (key === null) {
    return notFound();
  }
  const endsAt = Date.now() + PASS_LASTS_SECONDS * 1000;
  const signature = await crypto.subtle.sign("HMAC", key, maintenancePassText(endsAt));
  const pass = `${String(endsAt)}.${hexOf(new Uint8Array(signature))}`;
  return new Response(null, {
    status: 204,
    headers: {
      "Set-Cookie": `${MAINTENANCE_PASS_COOKIE}=${pass}; Path=/api; Max-Age=${String(PASS_LASTS_SECONDS)}; HttpOnly; Secure; SameSite=Strict`,
    },
  });
}
