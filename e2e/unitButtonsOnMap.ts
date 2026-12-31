import type { Locator, Page } from "@playwright/test";

export function unitButtonsOnMap(page: Page): Locator {
  return page.getByRole("list", { name: "Unit actions on the map" }).getByRole("button");
}
