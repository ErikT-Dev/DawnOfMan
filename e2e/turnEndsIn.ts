import type { Locator, Page } from "@playwright/test";

export function turnEndsIn(page: Page): Locator {
  return page.getByText("Turn ends in", { exact: true }).locator("xpath=following-sibling::dd");
}
