import type { TestHarness } from "wrangler";
import { PROTOCOL_VERSION } from "../../src/shared/PROTOCOL_VERSION.ts";
import { postRawIntent } from "./postRawIntent.ts";
import type { SiteReply } from "./SiteReply.ts";

export async function postSiteIntent(
  server: TestHarness,
  type: string,
  fields: Readonly<Record<string, unknown>>,
  cookie: string | null = null,
): Promise<SiteReply> {
  return postRawIntent(
    server,
    JSON.stringify({ ...fields, type, protocolVersion: PROTOCOL_VERSION }),
    cookie,
  );
}
