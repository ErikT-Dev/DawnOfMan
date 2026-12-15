import type { Locator, Page } from "@playwright/test";

export function ownBoard(page: Page): Locator {
  return page.getByRole("region", { name: "Your board" });
}
