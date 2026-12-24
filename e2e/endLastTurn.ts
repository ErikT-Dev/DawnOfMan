import { expect, type Page } from "@playwright/test";
import { closeGameWindow } from "./closeGameWindow";
import { endOfMatchOn } from "./endOfMatchOn";
import { loseFirstUnit } from "./loseFirstUnit";
import { unitToLoseOn } from "./unitToLoseOn";

export async function endLastTurn(page: Page): Promise<void> {
  const end = endOfMatchOn(page);
  const unitToLose = unitToLoseOn(page);
  await closeGameWindow(page);
  await page.getByRole("button", { name: "End turn" }).click();
  await expect(end.or(unitToLose)).toBeVisible();
  while (!(await end.isVisible())) {
    await loseFirstUnit(page);
    await expect(end.or(unitToLose)).toBeVisible();
  }
}
