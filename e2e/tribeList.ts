import type { Locator, Page } from "@playwright/test";

export function tribeList(page: Page): Locator {
  return page.getByRole("list", { name: "Your tribe", exact: true });
}
