import type { TestHarness } from "wrangler";
import { postSiteIntent } from "./postSiteIntent.ts";
import type { SiteReply } from "./SiteReply.ts";

type MatchRecord = Extract<SiteReply, { readonly type: "match_record" }>["record"];

export async function openRecord(server: TestHarness, recordId: string): Promise<MatchRecord> {
  const reply = await postSiteIntent(server, "open_record", { recordId });
  if (reply.type !== "match_record") {
    throw new Error(`the match record ${recordId} was answered with ${reply.type}`);
  }
  return reply.record;
}
