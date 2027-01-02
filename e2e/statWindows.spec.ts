import { expect, type Page } from "@playwright/test";
import type { Tribe } from "../src/rules/Tribe";
import { viewFor } from "../src/rules/viewFor";
import type { PlayerView } from "../src/shared/PlayerView";
import { checkScreen } from "./checkScreen";
import { expectNoScrolling } from "./expectNoScrolling";
import { ownBoard } from "./ownBoard";
import { partlyDiscoveredIsland } from "./partlyDiscoveredIsland";
import { partsWiderThanTheirPlace } from "./partsWiderThanTheirPlace";
import { showMadeUpView } from "./showMadeUpView";
import { startMatchOfTwo } from "./startMatchOfTwo";
import { test } from "./test";

const STRENGTH_GAINED_THIS_TURN = { strength: 3, strengthInEffect: 2 };

function viewOfIslandWhere(changes: Partial<Tribe>): PlayerView {
  const island = partlyDiscoveredIsland();
  const tribes = island.tribes.map((tribe) => ({ ...tribe, ...changes }));
  return viewFor({ ...island, tribes }, island.turn, 0);
}

async function expectWindowWhole(page: Page, name: string): Promise<void> {
  const window = page.getByRole("dialog", { name, exact: true });
  await expect(window).toBeVisible();
  expect(await partsWiderThanTheirPlace(window)).toEqual([]);
  await expectNoScrolling(window);
}

async function expectFocusOn(page: Page, buttonName: string): Promise<void> {
  await expect(page.getByRole("button", { name: buttonName, exact: true })).toBeFocused();
}

test("Strength opens a window that explains it, by mouse and keyboard, for both tribes", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(120_000);
  await startMatchOfTwo(browser, page, baseURL);
  await showMadeUpView(page, viewOfIslandWhere(STRENGTH_GAINED_THIS_TURN));

  await test.step("the player's own Strength, by keyboard", async () => {
    const strength = ownBoard(page).getByRole("button", { name: "Strength 3 (2)", exact: true });
    await strength.focus();
    await page.keyboard.press("Enter");
    await expectWindowWhole(page, "Strength");
    await expect(page.getByRole("dialog")).toContainText("Your Strength: 3 (2)");
    await checkScreen(page, testInfo, "strength-window");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expectFocusOn(page, "Strength 3 (2)");
  });
  await test.step("another tribe's Strength, by mouse", async () => {
    await page
      .getByRole("list", { name: "Tribes", exact: true })
      .getByRole("button", { name: /'s board$/ })
      .first()
      .click();
    await page.getByRole("button", { name: "Strength 3 (2)", exact: true }).click();
    await expectWindowWhole(page, "Strength");
    await expect(page.getByRole("dialog")).toContainText("'s Strength: 3 (2)");
    await checkScreen(page, testInfo, "strength-window-other-tribe");
  });
});
