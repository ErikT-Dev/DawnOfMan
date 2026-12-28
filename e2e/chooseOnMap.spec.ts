import { expect, type Locator, type Page } from "@playwright/test";
import { viewFor } from "../src/rules/viewFor";
import type { PlayerView } from "../src/shared/PlayerView";
import { checkScreen } from "./checkScreen";
import { clickTargetsUnder24Pixels } from "./clickTargetsUnder24Pixels";
import { partlyDiscoveredIsland } from "./partlyDiscoveredIsland";
import { sentIntents } from "./sentIntents";
import { showMadeUpView } from "./showMadeUpView";
import { showWholeFog } from "./showWholeFog";
import { startMatchOfTwo } from "./startMatchOfTwo";
import { steadyMapPicture } from "./steadyMapPicture";
import { test } from "./test";
import { tilesToChoose } from "./tilesToChoose";

const DRAG_BY = { x: -40, y: 30 } as const;
const LABEL_HEIGHTS_TO_THE_BOARD = 1.6;

function viewWithTilesToChoose(): PlayerView {
  const shown = partlyDiscoveredIsland();
  const events = ["Meadows", "Forest", "Waterbody"] as const;
  return viewFor({ ...shown, events }, shown.turn, 0);
}

function firstUnit(page: Page): Locator {
  return page.getByRole("list", { name: "Your units", exact: true }).getByRole("button").first();
}

type ScreenPlace = { readonly x: number; readonly y: number };

async function middleOf(label: Locator): Promise<ScreenPlace> {
  const box = await label.boundingBox();
  if (box === null) {
    throw new Error("the tile has no label");
  }
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
}

async function tileBelow(label: Locator): Promise<ScreenPlace> {
  const box = await label.boundingBox();
  const { x, y } = await middleOf(label);
  return { x, y: y + (box?.height ?? 0) * LABEL_HEIGHTS_TO_THE_BOARD };
}

async function dragMapFrom(page: Page, { x, y }: ScreenPlace): Promise<void> {
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + DRAG_BY.x, y + DRAG_BY.y, { steps: 5 });
  await page.mouse.up();
}

test("a player chooses where a unit moves on the map, by mouse and by keyboard", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(120_000);
  await startMatchOfTwo(browser, page, baseURL);
  const view = viewWithTilesToChoose();
  const [moves = []] = view.own.tileChoices.units.map(({ move }) => move);
  const sentMoves = sentIntents(page, "move");
  const tiles = tilesToChoose(page);
  function placesMovedTo(): ReadonlyArray<unknown> {
    return sentMoves().map(({ to }) => to);
  }
  const sentence = page.getByRole("status", { name: "Choosing a tile" });

  await test.step("the tiles glow, and dragging the map from one moves no unit", async () => {
    await showMadeUpView(page, view);
    await firstUnit(page).click();
    await expect(tiles).toHaveCount(moves.length);
    await expect(sentence).toHaveText("Click a glowing tile to move your Human there.");
    await steadyMapPicture(page);
    await checkScreen(page, testInfo, "tiles-to-choose");
    for (const placeOf of [middleOf, tileBelow]) {
      const before = await middleOf(tiles.last());
      await dragMapFrom(page, await placeOf(tiles.last()));
      await expect
        .poll(async () => (await middleOf(tiles.last())).x)
        .toBeCloseTo(before.x + DRAG_BY.x, 0);
      await expect(tiles.last()).toHaveText("Move here");
      await expect(tiles).toHaveCount(moves.length);
    }
    expect(placesMovedTo()).toEqual([]);
  });
  await test.step("one click on a glowing tile moves the unit", async () => {
    const { x, y } = await tileBelow(tiles.last());
    await page.mouse.click(x, y);
    await expect.poll(placesMovedTo).toEqual([moves.at(-1)]);
  });
  await test.step("the tiles are stepped through by keyboard, and Enter on one moves the unit", async () => {
    await page.reload();
    await firstUnit(page).focus();
    await page.keyboard.press("Enter");
    await expect(tiles.first()).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(tiles.nth(1)).toBeFocused();
    await page.keyboard.press("Enter");
    await expect.poll(placesMovedTo).toEqual([moves.at(-1), moves[1]]);
  });
  await test.step("zoomed out, every tile to choose is still large enough to click, and one click moves the unit", async () => {
    await page.reload();
    await firstUnit(page).click();
    await showWholeFog(page);
    expect(await clickTargetsUnder24Pixels(page)).toEqual([]);
    await steadyMapPicture(page);
    await checkScreen(page, testInfo, "tiles-to-choose-far");
    await tiles.first().click();
    await expect.poll(placesMovedTo).toEqual([moves.at(-1), moves[1], moves[0]]);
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
