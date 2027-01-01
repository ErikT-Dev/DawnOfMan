import { expect, type Locator } from "@playwright/test";

export async function selectInList(entry: Locator): Promise<void> {
  if ((await entry.getAttribute("aria-pressed")) !== "true") {
    await entry.click();
  }
  await expect(entry).toHaveAttribute("aria-pressed", "true");
}
