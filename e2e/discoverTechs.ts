import type { Page } from "@playwright/test";
import { discoveriesWindow } from "./discoveriesWindow";
import { openDiscoveries } from "./openDiscoveries";

export async function discoverTechs(page: Page, techs: ReadonlyArray<string>): Promise<void> {
  await openDiscoveries(page);
  const discover = discoveriesWindow(page).getByRole("list", { name: "Cards held", exact: true });
  for (const tech of techs) {
    await discover.getByRole("checkbox", { name: tech, exact: true }).check();
  }
  await discover
    .getByRole("button", { name: /^Discover \d/u, disabled: false })
    .first()
    .click();
}
