import { expect, type Page } from "@playwright/test";

export async function openDiscoveries(page: Page): Promise<void> {
  const button = page.getByRole("button", { name: /^Discoveries/u });
  if ((await button.getAttribute("aria-expanded")) !== "true") {
    await button.click();
  }
  await expect(page.getByRole("list", { name: "Card row" })).toBeAttached();
}
