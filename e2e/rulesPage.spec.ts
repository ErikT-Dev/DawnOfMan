import { expect, type Locator } from "@playwright/test";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { startMatch } from "./startMatch";
import { test } from "./test";

async function expectRulesPageOpensInNewTab(rulesLink: Locator): Promise<void> {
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
  await rules.close();
}

test("the lobby opens the rules page in a new tab", async ({ page }) => {
  await page.goto("/");
  await expectRulesPageOpensInNewTab(
    page.getByRole("region", { name: "Lobby" }).getByRole("link", { name: "Rules" }),
  );
});

test("the game menu opens the rules page in a new tab", async ({ page, browser, baseURL }) => {
  test.setTimeout(120_000);
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await startMatch(ann, bob);
  await page.getByRole("button", { name: "Menu" }).click();
  await expectRulesPageOpensInNewTab(
    page.getByRole("dialog", { name: "Game menu" }).getByRole("link", { name: "Rules" }),
  );
});
