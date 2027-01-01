import type { Page } from "@playwright/test";
import { ownUnits } from "./ownUnits";

const NUMBER_BEFORE = /^\d+, /u;

export async function ownUnitNames(page: Page): Promise<ReadonlyArray<string>> {
  const labels = await ownUnits(page).evaluateAll((buttons) =>
    buttons.map((button) => button.getAttribute("aria-label") ?? ""),
  );
  return labels.map((label) => label.replace(NUMBER_BEFORE, ""));
}
