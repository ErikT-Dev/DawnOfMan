import { AxeBuilder } from "@axe-core/playwright";
import { expect, type Page, type TestInfo } from "@playwright/test";
import { expectNoTileNumbers } from "./expectNoTileNumbers";
import { expectReadableOnSlate } from "./expectReadableOnSlate";
import { expectStatsWithIcons } from "./expectStatsWithIcons";
import { hasHorizontalScrolling } from "./hasHorizontalScrolling";
import { screenshot } from "./screenshot";

export async function checkScreen(page: Page, testInfo: TestInfo, name: string): Promise<void> {
  expect(await hasHorizontalScrolling(page)).toBe(false);
  await expectNoTileNumbers(page);
  await expectStatsWithIcons(page);
  await expectReadableOnSlate(page);
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
  await screenshot(page, testInfo, name);
}
