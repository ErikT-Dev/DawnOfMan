import { expect, type Locator, type Page } from "@playwright/test";

const MOST_STEPS = 150;

async function hasFocus(target: Locator): Promise<boolean> {
  return target.evaluate((element) => element === document.activeElement);
}

export async function tabTo(page: Page, target: Locator): Promise<void> {
  await expect(target).toBeVisible();
  for (let step = 0; step < MOST_STEPS && !(await hasFocus(target)); step += 1) {
    await page.keyboard.press("Tab");
  }
  await expect(target).toBeFocused();
}
