import type { Page } from "@playwright/test";
import { discoveriesWindow } from "./discoveriesWindow";
import { openDiscoveries } from "./openDiscoveries";

export async function rowCardTechs(page: Page, card: string): Promise<ReadonlyArray<string>> {
  await openDiscoveries(page);
  const techs = await discoveriesWindow(page)
    .getByRole("list", { name: "Card row" })
    .getByRole("list", { name: `Card ${card} discoveries` })
    .getByRole("listitem")
    .allInnerTexts();
  return techs.map((tech) => tech.trim().replaceAll(/\s+/gu, " "));
}
