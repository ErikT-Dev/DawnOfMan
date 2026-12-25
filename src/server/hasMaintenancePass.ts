import { MAINTENANCE_PASS_COOKIE } from "./MAINTENANCE_PASS_COOKIE";
import { maintenancePassKey } from "./maintenancePassKey";
import { maintenancePassText } from "./maintenancePassText";

const PASS = /^(?<endsAt>\d{1,15})\.(?<signature>[0-9a-f]{64})$/u;

function passIn(request: Request): string | null {
  const cookies = (request.headers.get("Cookie") ?? "").split(";").map((cookie) => cookie.trim());
  const start = `${MAINTENANCE_PASS_COOKIE}=`;
  return cookies.find((cookie) => cookie.startsWith(start))?.slice(start.length) ?? null;
}

function bytesOf(hex: string): Uint8Array {
  return Uint8Array.from(hex.match(/../gu) ?? [], (byte) => Number.parseInt(byte, 16));
}

export async function hasMaintenancePass(request: Request, env: Env): Promise<boolean> {
  const { endsAt, signature } = PASS.exec(passIn(request) ?? "")?.groups ?? {};
  if (endsAt === undefined || signature === undefined || Number(endsAt) <= Date.now()) {
    return false;
  }
  const key = await maintenancePassKey(env);
  return (
    key !== null &&
    crypto.subtle.verify("HMAC", key, bytesOf(signature), maintenancePassText(Number(endsAt)))
  );
}
