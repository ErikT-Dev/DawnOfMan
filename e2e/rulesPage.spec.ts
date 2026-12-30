import { expect, type Locator, type Page } from "@playwright/test";
import { expectAccessible } from "./expectAccessible";
import { expectNoTechNamed } from "./expectNoTechNamed";
import { expectNoTileNumbers } from "./expectNoTileNumbers";
import { expectReadableOnPanels } from "./expectReadableOnPanels";
import { expectStatsWithIcons } from "./expectStatsWithIcons";
import { hasHorizontalScrolling } from "./hasHorizontalScrolling";
import { playerOn } from "./playerOn";
import { screenshot } from "./screenshot";
import { secondWindow } from "./secondWindow";
import { startMatch } from "./startMatch";
import { test } from "./test";

async function openRulesPageInNewTab(rulesLink: Locator): Promise<Page> {
  const [rules] = await Promise.all([
    rulesLink.page().context().waitForEvent("page"),
    rulesLink.click(),
  ]);
  await rules.waitForLoadState();
  expect(new URL(rules.url()).pathname).toBe("/rules/");
  await expect(rules.getByRole("heading", { level: 1, name: "Dawn of Man" })).toBeVisible();
  await expect(rules.locator('[id="T2.1"]')).toContainText("Production");
  const island = rules.locator('img[src="design/island.jpg"]');
  await island.scrollIntoViewIfNeeded();
  await expect
    .poll(() => island.evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeGreaterThan(0);
  return rules;
}

test("the lobby opens the rules page in a new tab", async ({ page }) => {
  await page.goto("/");
  const rules = await openRulesPageInNewTab(
    page.getByRole("region", { name: "Lobby" }).getByRole("link", { name: "Rules" }),
  );
  await rules.close();
});

test("the rules page fits the screen and is accessible", async ({ page }, testInfo) => {
  await page.goto("/rules/");
  await expect(page.getByRole("heading", { level: 1, name: "Dawn of Man" })).toBeVisible();
  expect(await hasHorizontalScrolling(page)).toBe(false);
  await expectNoTileNumbers(page);
  await expectNoTechNamed(page);
  await expectStatsWithIcons(page);
  await expectAccessible(page);
  await screenshot(page, testInfo, "rules-page");
});

test("every text of the rules page can be read on its ground", async ({ page }) => {
  await page.goto("/rules/");
  await expect(page.getByRole("heading", { level: 1, name: "Dawn of Man" })).toBeVisible();
  await expectReadableOnPanels(page);
});

test("the rules page shows the cards of an age that a search finds", async ({ page }, testInfo) => {
  await page.goto("/rules/");
  await page.getByRole("searchbox", { name: "Search discovery names and effects" }).fill("fire");
  await page.getByRole("button", { name: "Age 1", exact: true }).click();
  await expect(page.getByText("2 cards", { exact: true })).toBeVisible();
  await page.getByRole("article").last().scrollIntoViewIfNeeded();
  await expectReadableOnPanels(page);
  await screenshot(page, testInfo, "rules-page-cards");
});

test("the game menu opens the rules page in a new tab", async ({ page, browser, baseURL }) => {
  test.setTimeout(120_000);
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await startMatch(ann, bob);
  await page.getByRole("button", { name: "Menu" }).click();
  const rules = await openRulesPageInNewTab(
    page.getByRole("dialog", { name: "Game menu" }).getByRole("link", { name: "Rules" }),
  );
  await rules.close();
});
