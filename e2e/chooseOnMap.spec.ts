import { expect, type Locator, type Page } from "@playwright/test";
import { createMatch } from "../src/rules/createMatch";
import { viewFor } from "../src/rules/viewFor";
import type { PlayerView } from "../src/shared/PlayerView";
import { checkScreen } from "./checkScreen";
import { clickTargetsUnder24Pixels } from "./clickTargetsUnder24Pixels";
import { islandMatch } from "./islandMatch";
import { partlyDiscovered } from "./partlyDiscovered";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { showMadeUpView } from "./showMadeUpView";
import { showWholeFog } from "./showWholeFog";
import { startMatch } from "./startMatch";
import { steadyMapPicture } from "./steadyMapPicture";
import { test } from "./test";
import { tilesToChoose } from "./tilesToChoose";

const ISLAND_SEED = 11;
const LABEL_HEIGHTS_TO_THE_BOARD = 1.6;

function viewWithTilesToChoose(): PlayerView {
  const { state } = createMatch(2, ISLAND_SEED, Date.now());
  const shown = partlyDiscovered({
    ...islandMatch(state),
    events: ["Meadows", "Forest", "Waterbody"],
  });
  return viewFor(shown, state.turn, 0);
}

function firstUnit(page: Page): Locator {
  return page.getByRole("list", { name: "Your units", exact: true }).getByRole("button").first();
}

async function clickTileBelowItsLabel(page: Page, label: Locator): Promise<void> {
  const box = await label.boundingBox();
  if (box === null) {
    throw new Error("the tile has no label");
  }
  await page.mouse.click(
    box.x + box.width / 2,
    box.y + box.height / 2 + box.height * LABEL_HEIGHTS_TO_THE_BOARD,
  );
}

test("a player chooses where a unit moves on the map, by mouse and by keyboard", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(120_000);
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await startMatch(ann, bob);
  const view = viewWithTilesToChoose();
  await showMadeUpView(page, view);
  const [moves] = view.own.tileChoices.units.map(({ move }) => move.length);
  const tiles = tilesToChoose(page);
  const sentence = page.getByRole("status", { name: "Choosing a tile" });

  await test.step("the tiles glow, and a click on one puts the button on it", async () => {
    await firstUnit(page).click();
    await expect(tiles).toHaveCount(moves ?? 0);
    await expect(sentence).toHaveText("Click a glowing tile to move your Human there.");
    await steadyMapPicture(page);
    await checkScreen(page, testInfo, "tiles-to-choose");
    await clickTileBelowItsLabel(page, tiles.last());
    await expect(tiles.last()).toHaveText("Move");
    await steadyMapPicture(page);
    await checkScreen(page, testInfo, "tile-chosen");
    await page.keyboard.press("Escape");
    await expect(tiles.last()).toHaveText("Move here");
  });
  await test.step("the tiles are stepped through and chosen by keyboard", async () => {
    await firstUnit(page).click();
    await expect(tiles).toHaveCount(0);
    await firstUnit(page).focus();
    await page.keyboard.press("Enter");
    await expect(tiles.first()).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(tiles.nth(1)).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(tiles.nth(1)).toHaveText("Move");
    await expect(tiles.nth(1)).toBeFocused();
  });
  await test.step("zoomed out, every tile to choose is still large enough to click", async () => {
    await showWholeFog(page);
    expect(await clickTargetsUnder24Pixels(page)).toEqual([]);
    await steadyMapPicture(page);
    await checkScreen(page, testInfo, "tiles-to-choose-far");
  });
  await test.step("any discovered tile opens its panel by keyboard", async () => {
    await page.getByRole("button", { name: "Step through the discovered tiles" }).focus();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    const stepped = page.getByRole("list", { name: "Discovered tiles" }).getByRole("button");
    await expect(stepped.first()).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(stepped.first()).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByLabel("Hex board")).toBeVisible();
    await checkScreen(page, testInfo, "stepped-to-a-tile");
    await page.keyboard.press("Escape");
    await expect(stepped).toHaveCount(0);
  });
});
