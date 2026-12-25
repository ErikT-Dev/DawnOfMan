import type { Page } from "@playwright/test";
import { openMenu } from "./openMenu";

export async function callCloseVote(page: Page): Promise<void> {
  await openMenu(page);
  await page.getByRole("button", { name: "Close match" }).click();
}
