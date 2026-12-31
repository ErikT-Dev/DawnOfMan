import { expect, type Locator, type Page } from "@playwright/test";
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
const LONGEST_TOTAL = { Food: 24, Culture: 1, Opportunity: 1 };

function viewWith(changes: Partial<TribeView>): PlayerView {
  const island = partlyDiscoveredIsland();
  const view = viewFor(island, island.turn, 0);
  const bars = { food: 6, foodLimit: 6, health: 8, healthLimit: 8 };
  return { ...view, tribes: view.tribes.map((tribe) => ({ ...tribe, ...bars, ...changes })) };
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

async function showOnBoard(page: Page, changes: Partial<TribeView>): Promise<void> {
  await showMadeUpView(page, viewWith(changes));
  await steadyMapPicture(page);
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
    await page
      .getByRole("list", { name: "Tribes", exact: true })
      .getByRole("button", { name: /'s board$/ })
      .first()
      .click();
    const board = page.getByRole("region", { name: /'s board$/ });
    await expect(barsOf(board).getByText("Will lose a unit")).toBeVisible();
    await expectBarsAndButtonWhole(board);
    await checkScreen(page, testInfo, "upkeep-other-tribe");
  });
  await test.step("the button opens the Upkeep window", async () => {
    await upkeepButton(page.getByRole("complementary")).click();
    await expect(page.getByRole("dialog", { name: "Upkeep" })).toBeVisible();
    await closeGameWindow(page);
  });
});
