import type { Locator, Page } from "@playwright/test";
import { tribeList } from "./tribeList";

const SETTLEMENT_ENTRY = /^\d+, (?:Settlement|Village|City)\b/u;

export function ownSettlements(page: Page): Locator {
  return tribeList(page).getByRole("button", { name: SETTLEMENT_ENTRY });
}
