import { expect, type Locator, type Page } from "@playwright/test";
import { viewFor } from "../src/rules/viewFor";
import type { PlayerView } from "../src/shared/PlayerView";
import { checkScreen } from "./checkScreen";
import { closeGameWindow } from "./closeGameWindow";
import { islandWithMissingFood } from "./islandWithMissingFood";
import { islandWithTileActions } from "./islandWithTileActions";
import { openDiscoveries } from "./openDiscoveries";
import { ownBoard } from "./ownBoard";
import { showMadeUpView } from "./showMadeUpView";
import { startMatchOfTwo } from "./startMatchOfTwo";
import { test } from "./test";
import { ownUnits } from "./ownUnits";
import { selectInList } from "./selectInList";

const FOOD_FOR_SCOUTING = 6;
const NOT_YOUR_TURN = "It is not your turn.";

function viewWithoutAction(): PlayerView {
  const island = islandWithMissingFood(FOOD_FOR_SCOUTING);
  const tribes = island.tribes.map((tribe) => ({ ...tribe, action: 0 }));
  return viewFor({ ...island, tribes }, island.turn, 0);
}

function viewInTheOthersTurn(): PlayerView {
  const island = islandWithTileActions();
  const other = island.tribes.find(({ seat }) => seat !== island.turn);
  return viewFor(island, other?.seat ?? island.turn, 0);
}

function button(page: Page, name: string): Locator {
  return page.getByRole("button", { name, exact: true });
}

async function selectFirstUnit(page: Page): Promise<void> {
  await selectInList(ownUnits(page).first());
}

async function expectWholeOnScreen(page: Page, shown: Locator): Promise<void> {
  const box = await shown.boundingBox();
  const { width, height } = page.viewportSize() ?? { width: 0, height: 0 };
  expect(box?.x).toBeGreaterThanOrEqual(0);
  expect(box?.y).toBeGreaterThanOrEqual(0);
  expect((box?.x ?? 0) + (box?.width ?? width)).toBeLessThanOrEqual(width);
  expect((box?.y ?? 0) + (box?.height ?? height)).toBeLessThanOrEqual(height);
}

test("a greyed out button says why it cannot be used, by mouse and by keyboard", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(120_000);
  await startMatchOfTwo(browser, page, baseURL);
  const reason = page.getByRole("tooltip");

  await test.step("pointing at one shows what is missing, and a click does nothing", async () => {
    await showMadeUpView(page, viewWithoutAction());
    await selectFirstUnit(page);
    const scout = button(page, "Scout");
    await scout.hover();
    await expect(reason).toHaveText("Needs 1 Action");
    await expect(scout).toHaveAccessibleDescription("Needs 1 Action");
    await expectWholeOnScreen(page, reason);
    await scout.click({ force: true });
    await expect(page.getByRole("region", { name: "Scouting" })).toHaveCount(0);
    await checkScreen(page, testInfo, "needs-an-action");
  });
  await test.step("the keyboard reaches one in the tile's panel, also after scrolling", async () => {
    await button(page, "Rebuild").focus();
    await page.keyboard.press("Tab");
    await expect(button(page, "Domesticate")).toBeFocused();
    await expect(reason).toBeVisible();
    await expectWholeOnScreen(page, reason);
    const [buttonBox, reasonBox] = await Promise.all([
      button(page, "Domesticate").boundingBox(),
      reason.boundingBox(),
    ]);
    const reasonEnd = (reasonBox?.y ?? 0) + (reasonBox?.height ?? 0);
    expect(Math.abs((buttonBox?.y ?? 0) - reasonEnd)).toBeLessThan(12);
    await checkScreen(page, testInfo, "reason-in-the-panel");
  });
  await test.step("in another player's turn End turn stays in its place, greyed out", async () => {
    await showMadeUpView(page, viewInTheOthersTurn());
    await button(page, "End turn").hover();
    await expect(reason).toHaveText(NOT_YOUR_TURN);
    await expectWholeOnScreen(page, reason);
    await checkScreen(page, testInfo, "another-players-turn");
  });
  await test.step("the board's buttons stay there too", async () => {
    const craft = ownBoard(page).getByRole("button", { name: "1 Influence: +1 craft" });
    await craft.hover();
    await expect(reason).toHaveText(NOT_YOUR_TURN);
    await expectWholeOnScreen(page, reason);
    await checkScreen(page, testInfo, "board-in-another-players-turn");
  });
  await test.step("Discoveries keeps Take and Master, greyed out", async () => {
    await openDiscoveries(page);
    const window = page.getByRole("dialog", { name: "Discoveries" });
    await window.getByRole("button", { name: /^Take/u }).first().hover();
    await expect(reason).toHaveText(NOT_YOUR_TURN);
    await expectWholeOnScreen(page, reason);
    await checkScreen(page, testInfo, "discoveries-in-another-players-turn");
    await expect(button(page, "Master")).toHaveAccessibleDescription(NOT_YOUR_TURN);
    await closeGameWindow(page);
  });
  await test.step("Traditions keeps Adopt and the spirit guidances, greyed out", async () => {
    await button(page, "Traditions").click();
    await button(page, "Adopt Better storage").hover();
    await expect(reason).toHaveText(NOT_YOUR_TURN);
    await expectWholeOnScreen(page, reason);
    await checkScreen(page, testInfo, "traditions-in-another-players-turn");
  });
});
