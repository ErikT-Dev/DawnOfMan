import { expect, type Page, type TestInfo } from "@playwright/test";
import { checkScreen } from "./checkScreen";
import { clickTargetsUnder24Pixels } from "./clickTargetsUnder24Pixels";

export async function checkAccountScreen(
  page: Page,
  testInfo: TestInfo,
  name: string,
): Promise<void> {
  expect(await clickTargetsUnder24Pixels(page)).toEqual([]);
  await checkScreen(page, testInfo, name);
}
