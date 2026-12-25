import { readSiteStatus } from "./readSiteStatus";
import type { SiteStatus } from "./SiteStatus";

const ANSWERS_WITHIN_MS = 5_000;

export async function readBrowserSiteStatus(): Promise<SiteStatus> {
  return readSiteStatus(async (url) =>
    fetch(url, { signal: AbortSignal.timeout(ANSWERS_WITHIN_MS) }),
  );
}
