import type { Page } from "@playwright/test";

export async function hasVerticalScrolling(page: Page): Promise<boolean> {
  return page.evaluate(
    () => document.documentElement.scrollHeight > document.documentElement.clientHeight,
  );
}
