import { siteAnswerOf } from "./siteAnswerOf";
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

export function createSitePost(fetchSite: SiteFetch): SitePost {
  return async (intent) => siteAnswerOf(await readReplyText(fetchSite, JSON.stringify(intent)));
}
