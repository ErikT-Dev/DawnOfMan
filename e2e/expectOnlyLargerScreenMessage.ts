import { expect, type Page } from "@playwright/test";
import { hasHorizontalScrolling } from "./hasHorizontalScrolling";

export const LARGER_SCREEN_HEADING = "Dawn of Man needs a larger screen.";
export const LARGER_SCREEN_TEXT = "Please use a browser window at least 1280 pixels wide.";
export const TOO_NARROW_SCREEN = { width: 1279, height: 720 };

export async function expectOnlyLargerScreenMessage(page: Page): Promise<void> {
  await expect(page.getByRole("heading", { level: 1, name: LARGER_SCREEN_HEADING })).toBeVisible();
  await expect(page.getByText(LARGER_SCREEN_TEXT)).toBeVisible();
  await expect(page.getByRole("heading")).toHaveCount(1);
  await expect(page.getByRole("button")).toHaveCount(0);
  await expect(page.getByRole("link")).toHaveCount(0);
  expect(await hasHorizontalScrolling(page)).toBe(false);
}
