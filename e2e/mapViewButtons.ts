import type { Locator, Page } from "@playwright/test";

export function mapViewButtons(page: Page): Locator {
  return page.getByRole("group", { name: "Map view" });
}
