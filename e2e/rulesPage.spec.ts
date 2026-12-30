import { expect, type Locator, type Page } from "@playwright/test";
import { checkScreen } from "./checkScreen";
import { expectReadableOnPanels } from "./expectReadableOnPanels";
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

test("the lobby opens the rules page in a new tab", async ({ page }, testInfo) => {
  test.setTimeout(120_000);
  await page.goto("/");
  const rules = await openRulesPageInNewTab(
    page.getByRole("region", { name: "Lobby" }).getByRole("link", { name: "Rules" }),
  );
  await rules.evaluate(() => {
    window.scrollTo(0, 0);
  });
  await checkScreen(rules, testInfo, "rules-page");
  await rules.getByRole("searchbox", { name: "Search tech names and effects" }).fill("fire");
  await rules.getByRole("button", { name: "Age 1", exact: true }).click();
  await expect(rules.getByText("2 cards", { exact: true })).toBeVisible();
  await rules.getByRole("article").last().scrollIntoViewIfNeeded();
  await expectReadableOnPanels(rules);
  await screenshot(rules, testInfo, "rules-page-cards");
  await rules.close();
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
