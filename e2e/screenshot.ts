import type { Page, TestInfo } from "@playwright/test";

export async function screenshot(page: Page, testInfo: TestInfo, name: string): Promise<void> {
  await page.screenshot({ path: testInfo.snapshotPath(`${name}.png`) });
}
