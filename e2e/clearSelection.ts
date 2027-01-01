import { expect, type Page } from "@playwright/test";
import { tribeList } from "./tribeList";

export async function clearSelection(page: Page): Promise<void> {
  await expect(tribeList(page)).toBeVisible();
  const selected = tribeList(page).getByRole("button", { pressed: true });
  if ((await selected.count()) > 0) {
    await selected.first().click();
    await page.mouse.move(0, 0);
    await page.locator(":focus").blur();
  }
  await expect(selected).toHaveCount(0);
}
