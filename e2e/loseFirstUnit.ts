import type { Page } from "@playwright/test";

export async function loseFirstUnit(page: Page): Promise<void> {
  await page.getByRole("list", { name: "Units to lose" }).getByRole("button").first().click();
}
