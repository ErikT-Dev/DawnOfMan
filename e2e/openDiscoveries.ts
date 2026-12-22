import { expect, type Page } from "@playwright/test";
import { discoveriesWindow } from "./discoveriesWindow";

export async function openDiscoveries(page: Page): Promise<void> {
  const button = page.getByRole("button", { name: /^Discoveries/u });
  if ((await button.getAttribute("aria-expanded")) !== "true") {
    await button.click();
  }
  await expect(discoveriesWindow(page).getByRole("list", { name: "Card row" })).toBeAttached();
}
