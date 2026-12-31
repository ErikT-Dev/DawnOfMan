import { expect, type Locator, type Page } from "@playwright/test";
import { viewFor } from "../src/rules/viewFor";
import { checkScreen } from "./checkScreen";
import { clearSelection } from "./clearSelection";
import { closeGameWindow } from "./closeGameWindow";
import { differingPixels } from "./differingPixels";
import { expectNoTechNamed } from "./expectNoTechNamed";
import { expectNoTileNumbers } from "./expectNoTileNumbers";
import { islandWithTileActions } from "./islandWithTileActions";
import { mapViewButtons } from "./mapViewButtons";
import { ownBoard } from "./ownBoard";
import { selectedTilePanel } from "./selectedTilePanel";
import { showMadeUpView } from "./showMadeUpView";
import { shownTexts } from "./shownTexts";
import { startMatchOfTwo } from "./startMatchOfTwo";
import { steadyMapPicture } from "./steadyMapPicture";
import { test } from "./test";
import { tileNumbersIn } from "./tileNumbersIn";
import { tilesToChoose } from "./tilesToChoose";
import { ownUnits } from "./ownUnits";
import { tribeList } from "./tribeList";

const PIXELS_OF_A_LIT_TILE = 500;
const STEPS_OUT_OF_VIEW = 40;
const STEPS_TO_THE_CLOSEST_ZOOM = 7;

const PAGE_WITH_TILE_NUMBERS = `
  <title>Tile 4</title>
  <p>Human on <b>Hex</b> <b>53</b></p>
  <p>53, Meadows</p>
  <p>Village at 2,-1</p>
  <p>Village at (2, 1)</p>
  <button title="Face-down hex -3,0">Move</button>
  <button aria-label="Move to hex number 7">Move</button>
  <img alt="Shrublands 12" />
  <input value="tile #9" />
  <p>Village at 4, -1</p>
  <button>Receive spirit guidance 1, -4 Health</button>
  <p>2,000 actions, +1 Food, -1 Culture</p>
  <p>Round 3, 2 players. Scouting +1 hex. Meadows with nuts</p>
`;

function piecesIn(list: Locator): Locator {
  return list.getByRole("button");
}

async function expectNoTileNumbersFromEachPiece(page: Page, list: Locator): Promise<void> {
  await expect(piecesIn(list)).not.toHaveCount(0);
  const pieces = await piecesIn(list).all();
  for (const piece of pieces) {
    await expect(piece).toHaveAccessibleName(
      /^(?:\d+, )?(?:Human|Warrior|Leader|Settlement|Village|City) in /u,
    );
    await piece.hover();
    await piece.click();
    await expect(selectedTilePanel(page)).toBeVisible();
    await expectNoTileNumbers(page);
    await piece.click();
  }
}

async function tilesInTheWindow(page: Page): Promise<number> {
  const boxes = await Promise.all(
    (await tilesToChoose(page).all()).map(async (tile) => tile.boundingBox()),
  );
  const { width, height } = page.viewportSize() ?? { width: 0, height: 0 };
  return boxes.filter(
    (box) => box !== null && box.x > 0 && box.x < width && box.y > 0 && box.y < height,
  ).length;
}

test("the check for tile numbers finds them in every kind of text and name", async ({ page }) => {
  await page.setContent(PAGE_WITH_TILE_NUMBERS);
  expect(tileNumbersIn(await shownTexts(page))).toEqual([
    "Tile 4",
    "Human on Hex 53",
    "53, Meadows",
    "Village at 2,-1",
    "Village at (2, 1)",
    "Village at 4, -1",
    "Face-down hex -3,0",
    "Move to hex number 7",
    "Shrublands 12",
    "tile #9",
  ]);
});

test("no part of the game screen names a tile by its number or coordinate", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(180_000);
  await startMatchOfTwo(browser, page, baseURL);
  const state = islandWithTileActions();
  await showMadeUpView(page, viewFor(state, state.turn, 0));
  const unit = ownUnits(page).first();
  await clearSelection(page);

  await test.step("the lists of units and settlements of both tribes", async () => {
    await expectNoTileNumbersFromEachPiece(page, tribeList(page));
    await page.getByRole("button", { name: "'s board" }).click();
    const board = page.getByRole("region", { name: "'s board" });
    for (const name of ["Units", "Settlements"]) {
      await expectNoTileNumbersFromEachPiece(page, board.getByRole("list", { name, exact: true }));
    }
    await checkScreen(page, testInfo, "pieces-of-another-tribe");
    await page.getByRole("button", { name: "Your board" }).click();
    await expect(ownBoard(page)).toBeVisible();
  });
  await test.step("each action that has its tile chosen on the map", async () => {
    await unit.click();
    const actions = page
      .getByRole("list", { name: "Choose a tile for" })
      .getByRole("button", { disabled: false });
    const names = await actions.allInnerTexts();
    expect(names.length).toBeGreaterThan(0);
    for (const name of names) {
      await actions.getByText(name, { exact: true }).click();
      await tilesToChoose(page).first().click();
      await expectNoTileNumbers(page);
      await page.getByRole("button", { name: "Cancel" }).click();
    }
    await unit.click();
  });
  await test.step("the discovered tiles stepped through by keyboard", async () => {
    await page.getByRole("button", { name: "Step through the discovered tiles" }).focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("list", { name: "Discovered tiles" })).toBeVisible();
    await expectNoTileNumbers(page);
    await page.keyboard.press("Escape");
  });
  await test.step("the windows and the chat", async () => {
    for (const opener of [/^Discoveries/u, /^Traditions/u, /^Menu$/u]) {
      await page.getByRole("button", { name: opener }).click();
      await expect(page.getByRole("dialog")).toBeVisible();
      await expectNoTileNumbers(page);
      await expectNoTechNamed(page);
      await closeGameWindow(page);
    }
    await page.getByRole("button", { name: /^Chat/u }).click();
    await expectNoTileNumbers(page);
    await expectNoTechNamed(page);
  });
});

test("a unit in a list lights up on the map and comes into view when it is clicked", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(120_000);
  await startMatchOfTwo(browser, page, baseURL);
  const state = islandWithTileActions();
  await showMadeUpView(page, viewFor(state, state.turn, 0));
  const unit = ownUnits(page);
  await clearSelection(page);

  await test.step("its tile lights up while it is pointed at", async () => {
    await page.waitForLoadState("networkidle");
    const dark = await steadyMapPicture(page);
    await unit.first().focus();
    const lit = await steadyMapPicture(page);
    expect(await differingPixels(page, dark, lit)).toBeGreaterThan(PIXELS_OF_A_LIT_TILE);
    await checkScreen(page, testInfo, "unit-lit-up");
    await unit.first().blur();
    expect(await differingPixels(page, dark, await steadyMapPicture(page))).toBeLessThan(
      PIXELS_OF_A_LIT_TILE,
    );
  });
  await test.step("a click brings it into view", async () => {
    await unit.first().click();
    await expect.poll(async () => tilesInTheWindow(page)).toBeGreaterThan(0);
    const zoomIn = mapViewButtons(page).getByRole("button", { name: "Zoom in" });
    for (let step = 0; step < STEPS_TO_THE_CLOSEST_ZOOM; step += 1) {
      await zoomIn.click();
    }
    for (let step = 0; step < STEPS_OUT_OF_VIEW; step += 1) {
      await page.keyboard.press("ArrowRight");
    }
    await expect.poll(async () => tilesInTheWindow(page)).toBe(0);
    await unit.first().click();
    await expect(tilesToChoose(page)).toHaveCount(0);
    await unit.first().click();
    await expect.poll(async () => tilesInTheWindow(page)).toBeGreaterThan(0);
  });
});
