import { parseSiteReply } from "../shared/parseSiteReply";
import type { Result } from "../shared/Result";
import type { SiteReply } from "../shared/SiteReply";
import type { SiteFailure } from "./SiteFailure";

export function siteAnswerOf(text: string | null): Result<SiteReply, SiteFailure> {
  if (text === null) {
    return { ok: false, error: "unreachable" };
  }
  const reply = parseSiteReply(text);
  if (!reply.ok) {
    return {
      ok: false,
      error: reply.error === "wrong_protocol_version" ? "outdated" : "unreachable",
    };
  }
  const isOutdated =
    reply.value.type === "rejected" && reply.value.reason === "wrong_protocol_version";
  return isOutdated ? { ok: false, error: "outdated" } : reply;
}
