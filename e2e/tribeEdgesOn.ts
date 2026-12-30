import type { Page } from "@playwright/test";

export async function tribeEdgesOn(page: Page): Promise<ReadonlyArray<string | undefined>> {
  const cards = page.getByRole("list", { name: "Tribes", exact: true }).getByRole("listitem");
  return cards.evaluateAll((shown) =>
    shown.map((card) => /([a-z]+)\.webp/u.exec(getComputedStyle(card).borderImageSource)?.[1]),
  );
}
