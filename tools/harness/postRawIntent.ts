import * as v from "valibot";
import type { TestHarness } from "wrangler";
import { SITE_ORIGIN } from "./SITE_ORIGIN.ts";
import { SITE_REPLY_SCHEMA } from "./SITE_REPLY_SCHEMA.ts";
import type { SiteReply } from "./SiteReply.ts";

export async function postRawIntent(
  server: TestHarness,
  body: string,
  cookie: string | null = null,
): Promise<SiteReply> {
  const response = await server.fetch(`${SITE_ORIGIN}/api/site`, {
    method: "POST",
    headers: cookie === null ? {} : { Cookie: cookie },
    body,
  });
  return v.parse(SITE_REPLY_SCHEMA, await response.json());
}
