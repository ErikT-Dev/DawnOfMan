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

const FULL_RESOURCES = {
  Opportunity: 1,
  Skill: 1,
  Culture: 1,
  Morale: 1,
  Production: 1,
  Idea: 1,
  Birth: 0,
};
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

test("Experience lights up while it can be used, and is spent in its own window", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(120_000);
  await startMatchOfTwo(browser, page, baseURL);

  await test.step("without enough experience the button is as usual", async () => {
    await showMadeUpView(page, viewOfIslandWhere({ experience: 0, markedBoxes: [] }));
    const button = ownBoard(page).getByRole("button", { name: "Experience 0", exact: true });
    await expect(button).toHaveAccessibleDescription("");
    await expect(button).toHaveCSS("border-image-source", /hide-edge/u);
  });
  await test.step("with enough experience it lights up and says so in words", async () => {
    await showMadeUpView(page, viewOfIslandWhere({ experience: 5, markedBoxes: [1] }));
    const button = ownBoard(page).getByRole("button", { name: "Experience 5", exact: true });
    await expect(button).toHaveAccessibleDescription("You can use it now.");
    await expect(button).toHaveCSS("border-image-source", /chosen-edge/u);
    expect(await partsWiderThanTheirPlace(ownBoard(page))).toEqual([]);
    await checkScreen(page, testInfo, "experience-to-use");
  });
  await test.step("the window shows the four boxes in one row, by mouse", async () => {
    await page.getByRole("button", { name: "Experience 5", exact: true }).click();
    await expectWindowWhole(page, "Experience");
    const boxes = page.getByRole("dialog").getByRole("button", { name: /^(?:✓ used|\d+ exp)/u });
    await expect(boxes).toHaveCount(5);
    const tops = await boxes.evaluateAll((buttons) =>
      buttons.map((button) => Math.round(button.getBoundingClientRect().top)),
    );
    expect(new Set(tops.slice(0, 4)).size).toBe(1);
    expect(tops[4]).toBeGreaterThan(tops[0] ?? Number.NaN);
    await checkScreen(page, testInfo, "experience-window");
    await page.keyboard.press("Escape");
    await expectFocusOn(page, "Experience 5");
  });
  await test.step("with full resources it also asks what to give up, by keyboard", async () => {
    await showMadeUpView(
      page,
      viewOfIslandWhere({ resources: FULL_RESOURCES, experience: 10, markedBoxes: [1] }),
    );
    await page.getByRole("button", { name: "Experience 10", exact: true }).focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("group", { name: "Resources are full. Give up" })).toBeVisible();
    await expectWindowWhole(page, "Experience");
    await checkScreen(page, testInfo, "experience-window-full-resources");
  });
});
