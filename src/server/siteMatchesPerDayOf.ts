import { settingOf } from "./settingOf";

const SITE_MATCHES_PER_DAY = 50;

export function siteMatchesPerDayOf(env: object): number {
  const matches = Number(settingOf(env, "SITE_MATCHES_PER_DAY") ?? Number.NaN);
  return Number.isInteger(matches) && matches > 0 ? matches : SITE_MATCHES_PER_DAY;
}
