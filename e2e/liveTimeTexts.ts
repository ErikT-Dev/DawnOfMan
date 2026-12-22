import type { Locator, Page } from "@playwright/test";

const TRIBE_TIME_BANK = /^Time bank \d+:\d\d$/u;

export function liveTimeTexts(page: Page): Locator {
  return page
    .getByText("Turn ends in", { exact: true })
    .locator("xpath=ancestor::dl")
    .or(page.getByText(TRIBE_TIME_BANK).locator("xpath=.."));
}
