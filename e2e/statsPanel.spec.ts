import { expect, type Locator, type Page } from "@playwright/test";
import { viewFor } from "../src/rules/viewFor";
import type { PlayerView } from "../src/shared/PlayerView";
import { checkScreen } from "./checkScreen";
import { clearSelection } from "./clearSelection";
import { clickTargetsUnder24Pixels } from "./clickTargetsUnder24Pixels";
import { differingPixels } from "./differingPixels";
import { islandWithBonuses } from "./islandWithBonuses";
import { ownBoard } from "./ownBoard";
import { partsWiderThanTheirPlace } from "./partsWiderThanTheirPlace";
import { showMadeUpView } from "./showMadeUpView";
import { startMatchOfTwo } from "./startMatchOfTwo";
import { steadyMapPicture } from "./steadyMapPicture";
import { test } from "./test";
import { ownUnits } from "./ownUnits";
import { selectInList } from "./selectInList";
import { tribeList } from "./tribeList";

const PIXELS_OF_LIT_TILES = 5_000;
const PIXELS_OF_THE_LINE_ITSELF = 1_000;
const TWO_DIGIT_COUNTS = {
  influenceCount: 10,
  strength: 12,
  victoryPoints: 23,
  endPoints: 14,
  upgrades: { Influence: 1, Strength: 1, Action: 0 },
} as const;
const MOST_LINES_OF_THE_TRIBE = 2;
const CLEAR_ABOVE_AN_ICON_PX = 9;
const WIDEST_EVENT_CARDS = ["Leafy Greens", "Waterbody", "Shrublands"] as const;
const PARTS_IN_ORDER = [
  "Points",
  "Food and Health",
  "Resources",
  "Tracks",
  "Strength",
  "Experience",
  "Hex upgrades",
  "Your tile bonuses",
  "Learnings",
  "Board actions",
  "Supplies and gains",
] as const;

async function topsOf(parts: ReadonlyArray<Locator>): Promise<ReadonlyArray<number>> {
  return Promise.all(parts.map(async (part) => (await part.boundingBox())?.y ?? Number.NaN));
}

function partOf(page: Page, name: string): Locator {
  const board = ownBoard(page);
  return board
    .getByRole("region", { name, exact: true })
    .or(board.getByLabel(name, { exact: true }))
    .or(board.getByRole("button", { name: new RegExp(`^${name} \\d`, "u") }))
    .first();
}

async function expectClearSpaceAboveIcons(page: Page): Promise<void> {
  const boxes = [
    ...(await partOf(page, "Points").getByRole("term").all()),
    ...(await partOf(page, "Tracks").getByRole("term").all()),
    ...(await partOf(page, "Resources").getByRole("listitem").all()),
  ];
  expect(boxes.length).toBeGreaterThan(0);
  for (const part of boxes) {
    const clear = await part.evaluate((held) => {
      const box = held.tagName === "LI" ? held : held.parentElement;
      const icon = held.querySelector("svg");
      return (icon?.getBoundingClientRect().top ?? 0) - (box?.getBoundingClientRect().top ?? 0);
    });
    expect(clear).toBeGreaterThanOrEqual(CLEAR_ABOVE_AN_ICON_PX);
  }
}

async function expectCountsInside(card: Locator): Promise<void> {
  const box = await card.boundingBox();
  let end = { x: 0, y: 0 };
  for (const count of await card.getByRole("definition").all()) {
    const place = await count.boundingBox();
    if (box === null || place === null) {
      throw new Error("a tribe's count is not shown");
    }
    expect(place.x + place.width).toBeLessThanOrEqual(box.x + box.width);
    expect(place.y > end.y || place.x >= end.x).toBe(true);
    end = { x: place.x + place.width, y: place.y };
  }
}

async function expectEventSpotsBesideTheClock(page: Page): Promise<void> {
  const clock = await page.getByText("Turn ends in").boundingBox();
  const spots = page.getByRole("list", { name: "Event spots" }).getByRole("button");
  await expect(spots).toHaveText(WIDEST_EVENT_CARDS.map((card) => new RegExp(`${card}$`, "u")));
  let end = 0;
  for (const spot of await spots.all()) {
    expect(await spot.evaluate((box) => box.scrollWidth <= box.clientWidth)).toBe(true);
    const box = await spot.boundingBox();
    expect(box?.x).toBeGreaterThanOrEqual(end);
    end = (box?.x ?? Number.NaN) + (box?.width ?? Number.NaN);
  }
  expect(end).toBeLessThan(clock?.x ?? Number.NaN);
}

async function expectTribeListWhole(page: Page): Promise<void> {
  const bar = page.getByRole("region", { name: "Selected unit and turn" });
  const box = await bar.boundingBox();
  const tops: number[] = [];
  for (const button of await tribeList(page).getByRole("button").all()) {
    await expect(button).toBeInViewport({ ratio: 1 });
    const buttonBox = await button.boundingBox();
    if (box === null || buttonBox === null) {
      throw new Error("the bottom bar shows no list of the tribe");
    }
    expect(buttonBox.y).toBeGreaterThanOrEqual(box.y);
    expect(buttonBox.y + buttonBox.height).toBeLessThanOrEqual(box.y + box.height);
    tops.push(Math.round(buttonBox.y));
  }
  expect(new Set(tops).size).toBeLessThanOrEqual(MOST_LINES_OF_THE_TRIBE);
}

test("the stats panel puts the most important first, lights up a bonus's tiles, and the bottom bar fits", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(120_000);
  await startMatchOfTwo(browser, page, baseURL);
  const state = islandWithBonuses();
  const seen = viewFor(state, state.turn, 0);
  const view: PlayerView = {
    ...seen,
    events: WIDEST_EVENT_CARDS,
    tribes: seen.tribes.map((tribe) => ({ ...tribe, ...TWO_DIGIT_COUNTS })),
  };
  await showMadeUpView(page, view);

  await test.step("the parts stand in the order of UI2.6, with nothing empty", async () => {
    const parts = PARTS_IN_ORDER.map((name) => partOf(page, name));
    const tops = await topsOf(parts);
    expect(tops).toEqual([...tops].sort((one, other) => one - other));
    await expect(ownBoard(page)).not.toContainText(/None|Nothing|Not chosen/u);
    expect(await clickTargetsUnder24Pixels(page)).toEqual([]);
  });
  await test.step("victory points show the end points in brackets and fit, on the board and in the list of tribes", async () => {
    await expect(partOf(page, "Points")).toHaveText("Victory points23 (+14)Age0");
    const cards = page.getByRole("list", { name: "Tribes", exact: true }).getByRole("listitem");
    await expect(cards).toHaveCount(view.tribes.length);
    for (const card of await cards.all()) {
      const points = card.getByRole("definition").filter({ hasText: "23 (+14)" });
      await expect(points).toHaveCount(1);
      await expectCountsInside(card);
    }
  });
  await test.step("no word on the board is cut, and the icons are clear of the edges of their boxes", async () => {
    expect(await partsWiderThanTheirPlace(ownBoard(page))).toEqual([]);
    await expectClearSpaceAboveIcons(page);
  });
  await test.step("the longest event names fit in the top bar", async () => {
    await expectEventSpotsBesideTheClock(page);
  });
  await test.step("the list of the tribe in the bottom bar is whole, with and without a selection", async () => {
    await clearSelection(page);
    await expectTribeListWhole(page);
    await selectInList(ownUnits(page).last());
    await expectTribeListWhole(page);
    await checkScreen(page, testInfo, "stats-panel-top");
  });
  await test.step("a line of the tile bonuses lights up its tiles until it is clicked again", async () => {
    const line = partOf(page, "Your tile bonuses").getByRole("button").first();
    await line.scrollIntoViewIfNeeded();
    const dark = await steadyMapPicture(page);
    await line.click();
    expect(await differingPixels(page, dark, await steadyMapPicture(page))).toBeGreaterThan(
      PIXELS_OF_LIT_TILES,
    );
    await line.click();
    expect(await differingPixels(page, dark, await steadyMapPicture(page))).toBeLessThan(
      PIXELS_OF_THE_LINE_ITSELF,
    );
    await line.click();
    await partOf(page, "Board actions").scrollIntoViewIfNeeded();
    await checkScreen(page, testInfo, "tile-bonus-lit");
  });
});
