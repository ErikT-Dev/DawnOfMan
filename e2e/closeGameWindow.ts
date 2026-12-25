import { expect, type Page } from "@playwright/test";

export async function closeGameWindow(page: Page): Promise<void> {
  const window = page.getByRole("dialog");
  if ((await window.count()) > 0) {
    await window.getByRole("button", { name: "Close", exact: true }).click();
    await expect(window).toHaveCount(0);
  }
}
