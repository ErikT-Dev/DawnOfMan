import * as v from "valibot";
import type { TestHarness } from "wrangler";
import { PROTOCOL_VERSION } from "../../src/shared/PROTOCOL_VERSION.ts";
import { SITE_ORIGIN } from "./SITE_ORIGIN.ts";
import { SITE_REPLY_SCHEMA } from "./SITE_REPLY_SCHEMA.ts";
import type { SiteReply } from "./SiteReply.ts";

export async function postSiteIntent(
  server: TestHarness,
  type: string,
  fields: Readonly<Record<string, unknown>>,
): Promise<SiteReply> {
  const response = await server.fetch(`${SITE_ORIGIN}/api/site`, {
    method: "POST",
    body: JSON.stringify({ ...fields, type, protocolVersion: PROTOCOL_VERSION }),
  });
  return v.parse(SITE_REPLY_SCHEMA, await response.json());
}
