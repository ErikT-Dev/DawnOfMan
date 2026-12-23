import type { HumanCheckSettings } from "../shared/HumanCheckSettings";
import { settingOf } from "./settingOf";
import { turnstileUrl } from "./turnstileUrl";

export function humanCheckSettingsOf(env: object): HumanCheckSettings | null {
  const siteKey = settingOf(env, "TURNSTILE_SITE_KEY");
  return siteKey === null
    ? null
    : { siteKey, scriptUrl: `${turnstileUrl(env, "api.js")}?render=explicit` };
}
