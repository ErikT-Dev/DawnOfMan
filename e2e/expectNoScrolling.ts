import { expect, type Locator } from "@playwright/test";

export async function expectNoScrolling(window: Locator): Promise<void> {
  const hidden = await window.evaluate((panel) => ({
    width: panel.scrollWidth - panel.clientWidth,
    height: panel.scrollHeight - panel.clientHeight,
  }));
  expect(hidden).toEqual({ width: 0, height: 0 });
}
