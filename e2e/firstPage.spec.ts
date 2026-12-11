import { AxeBuilder } from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { test } from "./test";

const LARGER_SCREEN_HEADING = "Dawn of Man needs a larger screen.";
const LARGER_SCREEN_TEXT = "Please use a browser window at least 1280 pixels wide.";

async function hasHorizontalScrolling(page: Page): Promise<boolean> {
  return page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
}

async function expectNoAccessibilityViolations(page: Page): Promise<void> {
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
}

test("shows the game name as its heading at a desktop size", async ({ page }, testInfo) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "Dawn of Man" })).toBeVisible();
  await expect(page.getByText(LARGER_SCREEN_TEXT)).toHaveCount(0);
  expect(await hasHorizontalScrolling(page)).toBe(false);
  await expectNoAccessibilityViolations(page);
  await page.screenshot({ path: testInfo.snapshotPath("first-page.png") });
});

test("shows only the larger screen message under 1280 pixels wide", async ({ page }) => {
  await page.setViewportSize({ width: 1279, height: 720 });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: LARGER_SCREEN_HEADING })).toBeVisible();
  await expect(page.getByText(LARGER_SCREEN_TEXT)).toBeVisible();
  await expect(page.getByRole("heading")).toHaveCount(1);
  expect(await hasHorizontalScrolling(page)).toBe(false);
  await expectNoAccessibilityViolations(page);
});
