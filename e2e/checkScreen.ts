import { expect, type Page, type TestInfo } from "@playwright/test";
import { expectAccessible } from "./expectAccessible";
import { expectNoTechNamed } from "./expectNoTechNamed";
import { expectNoTileNumbers } from "./expectNoTileNumbers";
import { expectReadableOnPanels } from "./expectReadableOnPanels";
import { expectStatsWithIcons } from "./expectStatsWithIcons";
import { hasHorizontalScrolling } from "./hasHorizontalScrolling";
import { screenshot } from "./screenshot";

export async function checkScreen(page: Page, testInfo: TestInfo, name: string): Promise<void> {
  expect(await hasHorizontalScrolling(page)).toBe(false);
  await expectNoTileNumbers(page);
  await expectNoTechNamed(page);
  await expectStatsWithIcons(page);
  await expectReadableOnPanels(page);
  await expectAccessible(page);
  await screenshot(page, testInfo, name);
}
