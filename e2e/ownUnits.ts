import type { Locator, Page } from "@playwright/test";
import { tribeList } from "./tribeList";

const UNIT_ENTRY = /^\d+, (?:Human|Warrior|Leader)\b/u;

export function ownUnits(page: Page): Locator {
  return tribeList(page).getByRole("button", { name: UNIT_ENTRY });
}
