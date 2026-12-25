import { COUNT_SITE_MATCHES_TODAY } from "./COUNT_SITE_MATCHES_TODAY";
import { siteMatchesPerDayOf } from "./siteMatchesPerDayOf";

const IS_LIMIT_REACHED = `SELECT (${COUNT_SITE_MATCHES_TODAY}) >= ?1 AS isReached`;

export async function isSiteMatchLimitReached(env: Env): Promise<boolean> {
  const isReached = await env.DB.prepare(IS_LIMIT_REACHED)
    .bind(siteMatchesPerDayOf(env), Date.now())
    .first("isReached");
  return isReached === 1;
}
