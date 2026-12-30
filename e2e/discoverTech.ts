import type { Page } from "@playwright/test";
import { discoveriesWindow } from "./discoveriesWindow";
import { openDiscoveries } from "./openDiscoveries";

export async function discoverTech(page: Page, tech: string): Promise<void> {
  await openDiscoveries(page);
  const held = discoveriesWindow(page).getByRole("list", { name: "Cards held", exact: true });
  await held.getByRole("radio", { name: tech, exact: true }).check();
  await held.getByRole("button", { name: /^Discover, card \d/u, disabled: false }).click();
}
