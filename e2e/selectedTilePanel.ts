import type { Locator, Page } from "@playwright/test";

export function selectedTilePanel(page: Page): Locator {
  return page.getByRole("region", { name: / (?:in|with) / });
}
