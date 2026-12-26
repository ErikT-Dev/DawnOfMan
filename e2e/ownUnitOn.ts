import type { Locator, Page } from "@playwright/test";
import type { ListedUnit } from "./ListedUnit";

export function ownUnitOn(page: Page, { place, name }: ListedUnit): Locator {
  return page
    .getByRole("list", { name: "Your units", exact: true })
    .getByRole("button")
    .nth(place)
    .filter({ hasText: name });
}
