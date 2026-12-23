import { settingOf } from "./settingOf";

const TURNSTILE_ADDRESS = "https://challenges.cloudflare.com";

export function turnstileUrl(env: object, file: "api.js" | "siteverify"): string {
  return `${settingOf(env, "TURNSTILE_ADDRESS") ?? TURNSTILE_ADDRESS}/turnstile/v0/${file}`;
}
