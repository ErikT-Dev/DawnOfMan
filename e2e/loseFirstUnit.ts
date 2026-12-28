import { expect, type Page } from "@playwright/test";
import { tilesToChoose } from "./tilesToChoose";

export async function loseFirstUnit(page: Page): Promise<void> {
  const unit = tilesToChoose(page).first();
  await expect(unit).toHaveAccessibleName(/^Lose this: /u);
  await unit.focus();
  await page.keyboard.press("Enter");
  await expect(unit).toHaveAccessibleName(/^Lose: /u);
  await page.keyboard.press("Enter");
}
