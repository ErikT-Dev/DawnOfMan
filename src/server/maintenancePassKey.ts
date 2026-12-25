import { settingOf } from "./settingOf";

export async function maintenancePassKey(env: Env): Promise<CryptoKey | null> {
  const secret = settingOf(env, "SITE_SECRET");
  return secret === null
    ? null
    : crypto.subtle.importKey(
        "raw",
        new TextEncoder().encode(secret),
        { name: "HMAC", hash: "SHA-256" },
        false,
        ["sign", "verify"],
      );
}
