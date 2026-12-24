import type { Locator, Page } from "@playwright/test";

export function endOfMatchOn(page: Page): Locator {
  return page.getByRole("region", { name: "The match is over" });
}
