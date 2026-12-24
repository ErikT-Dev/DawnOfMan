import type { Locator, Page } from "@playwright/test";

export function unitToLoseOn(page: Page): Locator {
  return page.getByRole("heading", { name: "Choose a unit to lose" });
}
