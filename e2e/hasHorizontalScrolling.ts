import type { Page } from "@playwright/test";

export async function hasHorizontalScrolling(page: Page): Promise<boolean> {
  return page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
}
