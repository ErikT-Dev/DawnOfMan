import type { Page } from "@playwright/test";
import { openMenu } from "./openMenu";

export async function leaveMatch(page: Page): Promise<void> {
  await openMenu(page);
  await page.getByRole("button", { name: "Leave match" }).click();
  await page.getByRole("button", { name: "Leave for good" }).click();
}
