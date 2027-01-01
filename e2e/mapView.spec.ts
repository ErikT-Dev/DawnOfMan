import { expect, type Locator, type Page } from "@playwright/test";
import { tileName } from "../src/client/tileName";
import { createMatch } from "../src/rules/createMatch";
import type { GameState } from "../src/rules/GameState";
import { viewFor } from "../src/rules/viewFor";
import type { PlayerView } from "../src/shared/PlayerView";
import { checkScreen } from "./checkScreen";
import { clearSelection } from "./clearSelection";
import { clickMiddleOfMap } from "./clickMiddleOfMap";
import { differingPixels } from "./differingPixels";
import { inTurnOrder } from "./inTurnOrder";
import { mapViewButtons } from "./mapViewButtons";
import { middleOf } from "./middleOf";
import { ownBoard } from "./ownBoard";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { selectedTilePanel } from "./selectedTilePanel";
import { showMadeUpView } from "./showMadeUpView";
import { showWholeFog } from "./showWholeFog";
import { startMatch } from "./startMatch";
import { startMatchOfTwo } from "./startMatchOfTwo";
import { steadyMapPicture } from "./steadyMapPicture";
import { test } from "./test";
import { ownUnits } from "./ownUnits";
import { selectInList } from "./selectInList";

const ARROW_KEYS = ["ArrowUp", "ArrowLeft", "ArrowRight", "ArrowDown"] as const;
const MIDDLE_OF_THE_FOG = "0,0";
const ISLAND_SEED = 11;
const PIXELS_OF_A_MOVED_MAP = 10_000;
const PIXELS_OF_A_STILL_MAP = 20;
const DRAGS_TO_THE_EDGE = 10;
const SHARE_OF_THE_WIDTH_DRAGGED = 0.2;
const STEPS_TO_ZOOM_IN = 4;
const LARGER_WINDOW_BY = { width: 400, height: 250 } as const;

async function expectNewPicture(page: Page, cause: string, before: Buffer): Promise<Buffer> {
  const after = await steadyMapPicture(page);
  expect(await differingPixels(page, before, after), `${cause} moves the map`).toBeGreaterThan(
    PIXELS_OF_A_MOVED_MAP,
  );
  return after;
}

async function pictureAfterKeysInTheMenu(page: Page, keys: ReadonlyArray<string>): Promise<Buffer> {
  await page.getByRole("button", { name: "Menu" }).click();
  await expect(page.getByRole("dialog", { name: "Game menu" })).toBeVisible();
  for (const key of [...keys, "Escape"]) {
    await page.keyboard.press(key);
  }
  await expect(page.getByRole("dialog")).toHaveCount(0);
  return steadyMapPicture(page);
}

async function showMiddleOfTheMap(page: Page): Promise<void> {
  await showWholeFog(page);
  for (let step = 0; step < STEPS_TO_ZOOM_IN; step += 1) {
    await mapViewButtons(page).getByRole("button", { name: "Zoom in" }).click();
  }
}

async function expectButtonsAndArrowKeysMoveTheMap(page: Page): Promise<void> {
  const buttons = mapViewButtons(page).getByRole("button");
  await expect(buttons).toHaveText(["+", "−"]);
  let picture = await steadyMapPicture(page);
  await buttons.first().click();
  picture = await expectNewPicture(page, "+", picture);
  await buttons.last().click();
  await expectNewPicture(page, "−", picture);
  await showMiddleOfTheMap(page);
  picture = await steadyMapPicture(page);
  for (const key of ARROW_KEYS) {
    await page.keyboard.press(key);
    picture = await expectNewPicture(page, key, picture);
  }
  const afterAWindow = await pictureAfterKeysInTheMenu(page, []);
  const afterAKeyInAWindow = await pictureAfterKeysInTheMenu(page, ["ArrowLeft"]);
  expect(await differingPixels(page, afterAWindow, afterAKeyInAWindow)).toBeLessThan(
    PIXELS_OF_A_STILL_MAP,
  );
}

function viewWithTheMiddle(state: GameState, isFaceUp: boolean): PlayerView {
  const hexes = state.hexes.map((hex) => ({
    ...hex,
    isFaceUp: hex.at === MIDDLE_OF_THE_FOG ? isFaceUp : true,
  }));
  return viewFor({ ...state, hexes }, state.turn, 0);
}

async function boardRows(panel: Locator): Promise<Readonly<Record<string, string>>> {
  return panel
    .getByLabel("Hex board")
    .evaluate((board) =>
      Object.fromEntries(
        [...board.querySelectorAll("div")].map((row) => [
          row.querySelector("dt")?.textContent ?? "",
          row.querySelector("dd")?.textContent ?? "",
        ]),
      ),
    );
}

async function expectBoardsOnTheMapMatchTheSelectedHex(page: Page): Promise<void> {
  await selectInList(ownUnits(page).first());
  const panel = selectedTilePanel(page);
  const hexName = (await panel.getByRole("heading", { level: 2 }).innerText()).trim();
  const rows = await boardRows(panel);
  const forage = rows["Forage type"] ?? "nothing";
  const gives = rows["Foraging gives"] ?? "nothing";
  const picture = panel.getByRole("img", { name: hexName });
  const pictureName = (await picture.getAttribute("alt")) ?? "";
  expect(pictureName).toContain(
    `${hexName}: ${rows["Food or extra type"] ?? ""}, forage ${forage}`,
  );
  for (const amount of gives.split(", ")) {
    expect(pictureName).toContain(amount);
  }
  await expect(
    page
      .getByRole("list", { name: "Boards on the map" })
      .getByRole("listitem")
      .filter({ hasText: "; selected" }),
  ).toHaveText(`${pictureName}; selected`);
}

test("the map moves by its buttons and the arrow keys, and its boards read the same as the panels", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(120_000);
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await startMatch(ann, bob);
  const [first] = await inTurnOrder(ann, bob);
  await expect(ownBoard(first.page).getByRole("region", { name: "Learnings" })).toHaveCount(0);
  await steadyMapPicture(first.page);
  await checkScreen(first.page, testInfo, "opening-view");
  await expectButtonsAndArrowKeysMoveTheMap(first.page);
  await expectBoardsOnTheMapMatchTheSelectedHex(first.page);
});

test("a click on a discovered tile opens its panel, and one in the fog opens nothing", async ({
  page,
  browser,
  baseURL,
}) => {
  test.setTimeout(120_000);
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await startMatch(ann, bob);
  const { state } = createMatch(2, ISLAND_SEED, Date.now());
  const annsView = viewWithTheMiddle(state, true);
  await showMadeUpView(ann.page, annsView);
  await showMadeUpView(bob.page, viewWithTheMiddle(state, false));
  for (const { page: window } of [ann, bob]) {
    await clearSelection(window);
    await showWholeFog(window);
    await steadyMapPicture(window);
    await clickMiddleOfMap(window);
  }
  const panelName = tileName(annsView, MIDDLE_OF_THE_FOG);
  await expect(ann.page.getByRole("region", { name: panelName })).toBeVisible();
  await steadyMapPicture(bob.page);
  await expect(selectedTilePanel(bob.page)).toHaveCount(0);
});

async function expectStillPicture(page: Page, cause: string, before: Buffer): Promise<void> {
  const after = await steadyMapPicture(page);
  expect(await differingPixels(page, before, after), `${cause} leaves the map`).toBeLessThan(
    PIXELS_OF_A_STILL_MAP,
  );
}

async function dropFocus(page: Page): Promise<void> {
  await page.evaluate(() => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  });
}

async function dragMapRight(page: Page, times: number): Promise<void> {
  const { x, y } = await middleOf(page.getByRole("img", { name: "Map of the island" }));
  for (let time = 0; time < times; time += 1) {
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + 2 * x * SHARE_OF_THE_WIDTH_DRAGGED, y, { steps: 3 });
    await page.mouse.up();
  }
  await dropFocus(page);
}

test("the map stops at its edge, also after the window has changed its size", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(120_000);
  await startMatchOfTwo(browser, page, baseURL);
  await dragMapRight(page, DRAGS_TO_THE_EDGE);
  await page.waitForLoadState("networkidle");
  await steadyMapPicture(page);
  await checkScreen(page, testInfo, "edge-of-the-map");
  const atTheEdge = await steadyMapPicture(page);
  await dragMapRight(page, 1);
  await expectStillPicture(page, "a drag past the edge", atTheEdge);
  await page.keyboard.press("ArrowLeft");
  await expectStillPicture(page, "an arrow key past the edge", atTheEdge);
  await page.keyboard.press("ArrowRight");
  await expectNewPicture(page, "an arrow key away from the edge", atTheEdge);

  const size = page.viewportSize();
  if (size === null) {
    throw new Error("the window has no size");
  }
  await page.setViewportSize({
    width: size.width + LARGER_WINDOW_BY.width,
    height: size.height + LARGER_WINDOW_BY.height,
  });
  await dragMapRight(page, DRAGS_TO_THE_EDGE);
  await page.setViewportSize(size);
  const inTheSmallerWindow = await steadyMapPicture(page);
  await page.keyboard.press("ArrowLeft");
  await expectStillPicture(page, "an arrow key in the smaller window", inTheSmallerWindow);
});
