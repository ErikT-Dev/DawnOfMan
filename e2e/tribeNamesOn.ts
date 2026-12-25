import type { Page } from "@playwright/test";

const TRIBE_NAME = /^(?<username>.+?)(?: \(you\))? · \w+$/u;

export async function tribeNamesOn(page: Page): Promise<ReadonlyArray<string>> {
  const labels = await page
    .getByRole("list", { name: "Tribes" })
    .getByText(TRIBE_NAME)
    .allInnerTexts();
  return labels.map((label) => TRIBE_NAME.exec(label)?.groups?.["username"] ?? label);
}
