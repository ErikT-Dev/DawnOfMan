import { REASON_TEXTS } from "./REASON_TEXTS";
import type { SiteStoreState } from "./SiteStoreState";

const UNREACHABLE_TEXT = "The site could not be reached. Check your connection and try again.";

export function siteNoticeText({ failure, rejection }: SiteStoreState): string | null {
  if (failure === "unreachable") {
    return UNREACHABLE_TEXT;
  }
  return rejection === null || rejection === "link_expired" ? null : REASON_TEXTS[rejection];
}
