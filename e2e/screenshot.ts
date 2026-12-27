import type { Page, TestInfo } from "@playwright/test";

const SHARP_ENOUGH_TO_READ = 70;

export async function screenshot(page: Page, testInfo: TestInfo, name: string): Promise<void> {
  await page.screenshot({
    path: testInfo.snapshotPath(`${name}.webp`),
    quality: SHARP_ENOUGH_TO_READ,
  });
}
