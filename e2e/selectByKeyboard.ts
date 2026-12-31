import { expect, type Locator } from "@playwright/test";

export async function selectByKeyboard(entry: Locator): Promise<void> {
  const isSelectedAlready = (await entry.getAttribute("aria-pressed")) === "true";
  await entry.focus();
  if (isSelectedAlready) {
    await entry.press("Enter");
    await expect(entry).toHaveAttribute("aria-pressed", "false");
  }
  await entry.press("Enter");
  await expect(entry).toHaveAttribute("aria-pressed", "true");
}
