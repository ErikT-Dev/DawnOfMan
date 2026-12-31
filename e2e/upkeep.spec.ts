import { expect, type Locator, type Page, type TestInfo } from "@playwright/test";
import type { Tribe } from "../src/rules/Tribe";
import { viewFor } from "../src/rules/viewFor";
import type { PlayerView } from "../src/shared/PlayerView";
import type { TribeView } from "../src/shared/TribeView";
import { checkScreen } from "./checkScreen";
import { closeGameWindow } from "./closeGameWindow";
import { ownBoard } from "./ownBoard";
import { partlyDiscoveredIsland } from "./partlyDiscoveredIsland";
import { partsWiderThanTheirPlace } from "./partsWiderThanTheirPlace";
import { showMadeUpView } from "./showMadeUpView";
import { startMatchOfTwo } from "./startMatchOfTwo";
import { steadyMapPicture } from "./steadyMapPicture";
import { test } from "./test";

type Place = NonNullable<Awaited<ReturnType<Locator["boundingBox"]>>>;

const LEAST_BUTTON_HEIGHT_PX = 40;
const NARROW_BOARD_BELOW_PX = 1920;
const MOST_LINES_OF_THE_TOTAL = { narrow: 3, wide: 2 } as const;
const HEIGHT_OF_TWO_LINES_PX = 66;
const MANY_TIMES_10_EXPERIENCE = { age: 6, boxTenUses: 11 };
const LONGEST_TOTAL = { Food: 24, Culture: 1, Opportunity: 1 };

function viewWith(changes: Partial<TribeView>): PlayerView {
  const island = partlyDiscoveredIsland();
  const view = viewFor(island, island.turn, 0);
  const bars = { food: 6, foodLimit: 6, health: 8, healthLimit: 8 };
  return { ...view, tribes: view.tribes.map((tribe) => ({ ...tribe, ...bars, ...changes })) };
}

function viewOfIslandWhere(changes: Partial<Tribe>): PlayerView {
  const island = partlyDiscoveredIsland();
  const tribes = island.tribes.map((tribe) => ({ ...tribe, ...changes }));
  return viewFor({ ...island, tribes }, island.turn, 0);
}

function upkeepButton(board: Locator): Locator {
  return board.getByRole("button", { name: /^Upkeep \(level /u });
}

function barsOf(board: Locator): Locator {
  return board.getByLabel("Food and Health");
}

async function placeOf(part: Locator): Promise<Place> {
  const place = await part.boundingBox();
  if (place === null) {
    throw new Error("a part of the board is not shown");
  }
  return place;
}

async function expectAmountsBesideNames(board: Locator): Promise<void> {
  for (const label of await barsOf(board).getByRole("term").all()) {
    const name = await placeOf(label);
    const amounts = await placeOf(label.locator("xpath=following-sibling::dd/span[1]"));
    expect(amounts.x).toBeGreaterThan(name.x + name.width);
  }
}

async function expectTotalOnFewLines(board: Locator): Promise<void> {
  const [, ...iconsOfTotal] = await upkeepButton(board).locator("svg").all();
  const places = await Promise.all(iconsOfTotal.map(placeOf));
  const lines = new Set(places.map(({ y }) => Math.round(y)));
  const width = board.page().viewportSize()?.width ?? 0;
  expect(lines.size).toBeLessThanOrEqual(
    MOST_LINES_OF_THE_TOTAL[width < NARROW_BOARD_BELOW_PX ? "narrow" : "wide"],
  );
}

async function expectBarsAndButtonWhole(board: Locator): Promise<void> {
  expect(await partsWiderThanTheirPlace(barsOf(board))).toEqual([]);
  expect(await partsWiderThanTheirPlace(upkeepButton(board))).toEqual([]);
  const bars = await placeOf(barsOf(board));
  const button = await placeOf(upkeepButton(board));
  expect(button.width).toBeCloseTo(bars.width, 0);
  expect(button.y).toBeGreaterThan(bars.y + bars.height);
  expect(button.height).toBeGreaterThanOrEqual(LEAST_BUTTON_HEIGHT_PX);
  await expectTotalOnFewLines(board);
  await expectAmountsBesideNames(board);
}

async function expectNoScrolling(window: Locator): Promise<void> {
  const hidden = await window.evaluate((panel) => ({
    width: panel.scrollWidth - panel.clientWidth,
    height: panel.scrollHeight - panel.clientHeight,
  }));
  expect(hidden).toEqual({ width: 0, height: 0 });
}

async function expectTrailInside(window: Locator): Promise<void> {
  const panel = await placeOf(window);
  const marker = await placeOf(window.locator("bdi"));
  expect(marker.x).toBeGreaterThan(panel.x);
  expect(marker.x + marker.width).toBeLessThan(panel.x + panel.width);
}

async function expectWindowWhole(page: Page): Promise<void> {
  const window = page.getByRole("dialog", { name: "Upkeep" });
  const sum = window.getByText(/pays? now:/u).locator("xpath=..");
  for (const part of [sum, ...(await window.getByRole("table").all())]) {
    expect(await partsWiderThanTheirPlace(part)).toEqual([]);
  }
  await expectNoScrolling(window);
  await expectTrailInside(window);
  const { height } = await placeOf(sum);
  expect(height).toBeLessThan(HEIGHT_OF_TWO_LINES_PX);
}

async function showOnBoard(page: Page, changes: Partial<TribeView>): Promise<void> {
  await showMadeUpView(page, viewWith(changes));
  await steadyMapPicture(page);
}

async function showIsland(page: Page, changes: Partial<Tribe>): Promise<void> {
  await showMadeUpView(page, viewOfIslandWhere(changes));
  await steadyMapPicture(page);
}

async function showOtherBoard(page: Page): Promise<void> {
  await page
    .getByRole("list", { name: "Tribes", exact: true })
    .getByRole("button", { name: /'s board$/ })
    .first()
    .click();
}

async function expectWindowOnOwnBoard(page: Page, testInfo: TestInfo, name: string): Promise<void> {
  await upkeepButton(ownBoard(page)).click();
  await expectWindowWhole(page);
  await checkScreen(page, testInfo, name);
  await closeGameWindow(page);
}

test("the upkeep button and the stripes fit on the board and say what the tribe pays and loses", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(120_000);
  await startMatchOfTwo(browser, page, baseURL);
  const own = ownBoard(page);

  await test.step("a part of the Food and Health would be lost", async () => {
    await showOnBoard(page, { endOfTurnLoss: { food: 4, health: 2, willLoseUnit: false } });
    await expect(barsOf(own)).toContainText("−4");
    await expectBarsAndButtonWhole(own);
    await checkScreen(page, testInfo, "upkeep-stripes");
  });
  await test.step("the longest total fits beside the warning that a unit will be lost", async () => {
    const upkeepOfNow = viewWith({}).tribes[0]?.upkeep;
    if (upkeepOfNow === undefined) {
      throw new Error("the made up view has no tribe");
    }
    await showOnBoard(page, {
      food: 3,
      upkeepLevel: 16,
      upkeep: { ...upkeepOfNow, total: LONGEST_TOTAL },
      endOfTurnLoss: { food: 3, health: 8, willLoseUnit: true },
    });
    await expect(upkeepButton(own)).toHaveAccessibleName(
      "Upkeep (level 16) 24 Food, 1 Culture, 1 Opportunity",
    );
    await expect(barsOf(own).getByText("You will lose a unit")).toBeVisible();
    await expectBarsAndButtonWhole(own);
    await checkScreen(page, testInfo, "upkeep-longest-total");
  });
  await test.step("another tribe's board shows the same about that tribe", async () => {
    await showOtherBoard(page);
    const board = page.getByRole("region", { name: /'s board$/ });
    await expect(barsOf(board).getByText("Will lose a unit")).toBeVisible();
    await expectBarsAndButtonWhole(board);
    await checkScreen(page, testInfo, "upkeep-other-tribe");
  });
  await test.step("the button opens the Upkeep window about that tribe", async () => {
    await showIsland(page, {});
    await showOtherBoard(page);
    await upkeepButton(page.getByRole("complementary")).click();
    await expectWindowWhole(page);
    await checkScreen(page, testInfo, "upkeep-window-other-tribe");
    await closeGameWindow(page);
  });
});

test("the Upkeep window shows the sum, the trail and the tables whole at every level", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(120_000);
  await startMatchOfTwo(browser, page, baseURL);

  await expectWindowOnOwnBoard(page, testInfo, "upkeep-window-start");
  await showIsland(page, {});
  await expect(upkeepButton(ownBoard(page))).toContainText("level 15");
  await expectWindowOnOwnBoard(page, testInfo, "upkeep-window-later");
  await showIsland(page, MANY_TIMES_10_EXPERIENCE);
  await expect(upkeepButton(ownBoard(page))).toContainText("level -2");
  await expectWindowOnOwnBoard(page, testInfo, "upkeep-window-below-0");
  await showIsland(page, { domesticated: [] });
  await expect(upkeepButton(ownBoard(page))).toContainText("level 16");
  await expectWindowOnOwnBoard(page, testInfo, "upkeep-window-highest");
});
