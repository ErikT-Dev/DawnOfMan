import { AxeBuilder } from "@axe-core/playwright";
import { expect, type Page, type TestInfo } from "@playwright/test";
import { hasHorizontalScrolling } from "./hasHorizontalScrolling";
import { screenshot } from "./screenshot";

export async function checkScreen(page: Page, testInfo: TestInfo, name: string): Promise<void> {
  expect(await hasHorizontalScrolling(page)).toBe(false);
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
  await screenshot(page, testInfo, name);
}
