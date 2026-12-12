import { parseSiteReply } from "../shared/parseSiteReply";
import type { Result } from "../shared/Result";
import type { SiteReply } from "../shared/SiteReply";
import type { SiteFailure } from "./SiteFailure";
import type { SiteFetch } from "./SiteFetch";
import type { SitePost } from "./SitePost";

const SITE_INTENT_URL = "/api/site";

async function readReplyText(fetchSite: SiteFetch, body: string): Promise<string | null> {
  try {
    const response = await fetchSite(SITE_INTENT_URL, { method: "POST", body });
    return await response.text();
  } catch {
    return null;
  }
}

function siteAnswerOf(text: string | null): Result<SiteReply, SiteFailure> {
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

export function createSitePost(fetchSite: SiteFetch): SitePost {
  return async (intent) => siteAnswerOf(await readReplyText(fetchSite, JSON.stringify(intent)));
}
