import * as v from "valibot";
import type { TestHarness } from "wrangler";
import { SITE_ORIGIN } from "./SITE_ORIGIN.ts";
import type { SiteAccount } from "./SiteAccount.ts";

const STATUS_SCHEMA = v.object({ isUnderMaintenance: v.boolean() });

export async function isSiteClosedTo(
  server: TestHarness,
  { cookie }: Pick<SiteAccount, "cookie">,
): Promise<boolean> {
  const response = await server.fetch(`${SITE_ORIGIN}/api/site-status`, {
    headers: cookie === null ? {} : { Cookie: cookie },
  });
  return v.parse(STATUS_SCHEMA, await response.json()).isUnderMaintenance;
}
