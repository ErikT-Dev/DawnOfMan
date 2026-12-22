import type { Locator, Page } from "@playwright/test";

export function discoveriesWindow(page: Page): Locator {
  return page.getByRole("dialog", { name: "Discoveries" });
}
