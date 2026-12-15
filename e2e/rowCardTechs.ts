import type { Page } from "@playwright/test";

export async function rowCardTechs(page: Page, card: string): Promise<ReadonlyArray<string>> {
  const techs = await page
    .getByRole("list", { name: "Card row" })
    .getByRole("list", { name: `Card ${card} techs` })
    .getByRole("listitem")
    .allInnerTexts();
  return techs.map((tech) => tech.trim());
}
