import type { Page } from "@playwright/test";
import { openDiscoveries } from "./openDiscoveries";

const CARD_NUMBER = /^Card (?<card>\d+)$/u;

export async function rowCards(page: Page): Promise<ReadonlyArray<string>> {
  await openDiscoveries(page);
  const headings = await page
    .getByRole("list", { name: "Card row" })
    .getByRole("heading")
    .allInnerTexts();
  return headings.map((heading) => CARD_NUMBER.exec(heading.trim())?.groups?.["card"] ?? "");
}
