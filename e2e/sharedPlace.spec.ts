import { expect, type Locator, type Page } from "@playwright/test";
import { viewFor } from "../src/rules/viewFor";
import { changeMatchOn } from "./changeMatchOn";
import { checkAccountScreen } from "./checkAccountScreen";
import { clearSelection } from "./clearSelection";
import { differingPixels } from "./differingPixels";
import { islandWithBonuses } from "./islandWithBonuses";
import { partsWiderThanTheirPlace } from "./partsWiderThanTheirPlace";
import { selectedTilePanel } from "./selectedTilePanel";
import { showMadeUpView } from "./showMadeUpView";
import { startMatchOfTwo } from "./startMatchOfTwo";
import { steadyMapPicture } from "./steadyMapPicture";
import { test } from "./test";
import { tilesToChoose } from "./tilesToChoose";
import { withFourTribes } from "./withFourTribes";
import { ownUnits } from "./ownUnits";

const SHARE_OF_LIT_TILES = 0.05;
const SHARE_OF_PANEL_SHADOWS = 0.02;
const LEAST_SHARE_OF_THE_COLUMN = 0.45;

function findPanel(page: Page): Locator {
  return page.getByRole("region", { name: "Find on the map" });
}

function chatPanel(page: Page): Locator {
  return page.getByRole("region", { name: "Chat" });
}

function leftColumn(page: Page): Locator {
  return page.getByRole("region", { name: "Tribes" }).locator("..");
}

async function heightOf(part: Locator): Promise<number> {
  return (await part.boundingBox())?.height ?? Number.NaN;
}

async function expectWithinTheColumn(page: Page, panel: Locator): Promise<void> {
  const tribes = await page.getByRole("region", { name: "Tribes" }).boundingBox();
  const bar = await page.getByRole("region", { name: "Selected unit and turn" }).boundingBox();
  const box = await panel.boundingBox();
  if (tribes === null || bar === null || box === null) {
    throw new Error("a part of the game screen is not shown");
  }
  expect(box.x).toBe(tribes.x);
  expect(box.width).toBe(tribes.width);
  expect(box.y).toBeGreaterThan(tribes.y + tribes.height);
  expect(box.y + box.height).toBeLessThan(bar.y);
}

async function tilesToMoveTo(page: Page): Promise<ReadonlyArray<string>> {
  await steadyMapPicture(page, [leftColumn(page)]);
  const labels = await tilesToChoose(page).all();
  const boxes = await Promise.all(labels.map((label) => label.boundingBox()));
  const pictures: string[] = [];
  for (const box of boxes) {
    if (box === null) {
      throw new Error("a tile to choose is not shown");
    }
    const middle = box.x + box.width / 2;
    const clip = { x: middle - 8, y: box.y + box.height + 2, width: 16, height: 6 };
    pictures.push((await page.screenshot({ clip })).toString("base64"));
  }
  return pictures;
}

test("Find, the chat and the selected tile share the place under the tribes", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(120_000);
  await startMatchOfTwo(browser, page, baseURL);
  const state = islandWithBonuses();
  await showMadeUpView(page, viewFor(state, state.turn, 0));
  await clearSelection(page);
  const { width, height } = page.viewportSize() ?? { width: 0, height: 0 };
  const dark = await steadyMapPicture(page, [leftColumn(page)]);

  await test.step("a search lights up its tiles, also while the chat hides Find", async () => {
    await expectWithinTheColumn(page, findPanel(page));
    await findPanel(page)
      .getByRole("button", { name: /^Food, / })
      .click();
    await findPanel(page)
      .getByRole("button", { name: /^Nuts, / })
      .click();
    const lit = await steadyMapPicture(page, [leftColumn(page)]);
    expect(await differingPixels(page, dark, lit)).toBeGreaterThan(
      width * height * SHARE_OF_LIT_TILES,
    );
    await expect(findPanel(page).getByRole("button", { name: "Clear" })).toBeInViewport({
      ratio: 1,
    });
    for (const name of ["Close Find on the map", "Clear"]) {
      const row = findPanel(page).getByRole("button", { name }).locator("..");
      expect(await partsWiderThanTheirPlace(row)).toEqual([]);
    }
    await checkAccountScreen(page, testInfo, "find-on-the-map");
    await page.getByRole("button", { name: "Chat", exact: true }).click();
    await expect(findPanel(page)).toHaveCount(0);
    await expectWithinTheColumn(page, chatPanel(page));
    expect(
      await differingPixels(page, lit, await steadyMapPicture(page, [leftColumn(page)])),
    ).toBeLessThan(width * height * SHARE_OF_PANEL_SHADOWS);
    expect(await partsWiderThanTheirPlace(chatPanel(page))).toEqual([]);
    await checkAccountScreen(page, testInfo, "chat-during-a-search");
  });
  await test.step("a selected tile takes the place of the chat, and Find comes back after it", async () => {
    const unit = ownUnits(page);
    await unit.first().click();
    await expect(chatPanel(page)).toHaveCount(0);
    await expectWithinTheColumn(page, selectedTilePanel(page));
    expect(await partsWiderThanTheirPlace(selectedTilePanel(page))).toEqual([]);
    await checkAccountScreen(page, testInfo, "tile-during-a-search");
    await page.getByRole("button", { name: /^Find \(/ }).click();
    await findPanel(page)
      .getByRole("button", { name: /^Food, / })
      .click();
    const searched = await tilesToMoveTo(page);
    await findPanel(page).getByRole("button", { name: "Clear" }).click();
    const plain = await tilesToMoveTo(page);
    expect(searched.length).toBeGreaterThan(0);
    expect(searched).toEqual(plain);
    await findPanel(page)
      .getByRole("button", { name: /^Nuts, / })
      .click();
    await unit.first().click();
    await unit.first().click();
    await expect(findPanel(page)).toBeVisible();
  });
  await test.step("the browser remembers that Find was closed", async () => {
    await page.getByRole("button", { name: "Close Find on the map" }).click();
    await page.reload();
    await expect(page.getByRole("button", { name: "Find", exact: true })).toBeVisible();
    await expect(findPanel(page)).toHaveCount(0);
    await page.getByRole("button", { name: "Find", exact: true }).click();
  });
  await test.step("four tribes scroll and leave the place its height", async () => {
    await changeMatchOn(page, (view) => withFourTribes(view, []), {});
    await clearSelection(page);
    await expectWithinTheColumn(page, findPanel(page));
    await checkAccountScreen(page, testInfo, "find-with-four-tribes");
    await page.getByRole("button", { name: "Chat", exact: true }).click();
    const column = await heightOf(leftColumn(page));
    expect(await heightOf(chatPanel(page))).toBeGreaterThan(column * LEAST_SHARE_OF_THE_COLUMN);
    await checkAccountScreen(page, testInfo, "chat-with-four-tribes");
  });
});
