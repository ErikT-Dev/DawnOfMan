import type { Locator, Page } from "@playwright/test";
import type { ListedUnit } from "./ListedUnit";
import { ownUnits } from "./ownUnits";

export function ownUnitOn(page: Page, { place, name }: ListedUnit): Locator {
  return ownUnits(page).nth(place).and(page.getByRole("button", { name }));
}
