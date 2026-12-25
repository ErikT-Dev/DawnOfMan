import type { HistoryPage } from "./HistoryPage";
import type { SitePage } from "./SitePage";

export function isHistoryPage(page: SitePage): page is HistoryPage {
  return page.kind === "match_history" || page.kind === "match_record";
}
