import { wholeSettingOf } from "./wholeSettingOf";

const SITE_MATCHES_PER_DAY = 50;

export function siteMatchesPerDayOf(env: object): number {
  return wholeSettingOf(env, "SITE_MATCHES_PER_DAY", SITE_MATCHES_PER_DAY);
}
