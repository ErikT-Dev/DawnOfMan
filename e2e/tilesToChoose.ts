import type { Locator, Page } from "@playwright/test";

export function tilesToChoose(page: Page): Locator {
  return page.getByRole("list", { name: "Tiles to choose" }).getByRole("button");
}
