import { expect, type Page } from "@playwright/test";
import { discoveriesWindow } from "./discoveriesWindow";
import { openDiscoveries } from "./openDiscoveries";

export async function takeCard(page: Page, card: string): Promise<void> {
  await openDiscoveries(page);
  await page
    .getByRole("list", { name: "Card row" })
    .getByRole("button", { name: new RegExp(`^Take .*, card ${card}$`, "u") })
    .click();
  await expect(
    discoveriesWindow(page)
      .getByRole("list", { name: "Cards held", exact: true })
      .getByRole("list", { name: `Card ${card} discoveries`, exact: true }),
  ).toBeVisible();
}
