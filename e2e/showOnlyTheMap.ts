import type { ElementHandle, Page } from "@playwright/test";

const ONLY_THE_MAP = "*:not(:has(canvas)):not(canvas) { visibility: hidden !important; }";

export async function showOnlyTheMap(page: Page): Promise<ElementHandle> {
  return page.addStyleTag({ content: ONLY_THE_MAP });
}
