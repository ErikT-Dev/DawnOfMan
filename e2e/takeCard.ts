import { expect, type Page } from "@playwright/test";
import { openDiscoveries } from "./openDiscoveries";
import { ownBoard } from "./ownBoard";

export async function takeCard(page: Page, card: string): Promise<void> {
  await openDiscoveries(page);
  await page.getByRole("button", { name: `Take card ${card}`, exact: true }).click();
  await expect(
    ownBoard(page).getByRole("list", { name: `Card ${card} techs`, exact: true }),
  ).toBeVisible();
}
