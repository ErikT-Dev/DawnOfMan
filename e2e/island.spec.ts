import { expect, type Locator, type Page, type TestInfo } from "@playwright/test";
import { viewFor } from "../src/rules/viewFor";
import { acceptMatch } from "./acceptMatch";
import { checkScreen } from "./checkScreen";
import { coloursIn } from "./coloursIn";
import { createRoom } from "./createRoom";
import { inTurnOrder } from "./inTurnOrder";
import { islandMatch } from "./islandMatch";
import { joinRoom } from "./joinRoom";
import { mapViewButtons } from "./mapViewButtons";
import { playerOn } from "./playerOn";
import { readRoomState } from "./readRoomState";
import { secondWindow } from "./secondWindow";
import { selectedTilePanel } from "./selectedTilePanel";
import { showMadeUpView } from "./showMadeUpView";
import { showWholeFog } from "./showWholeFog";
import { steadyMapPicture } from "./steadyMapPicture";
import { test } from "./test";

const PLAYERS_IN_ROOM = 2;
const CLOSE_ZOOM_STEPS = 2;
const COLOURS_OF_A_DRAWN_TILE = 50;
const HEXES_WITH_OWN_PIECES = 5;

async function expectReachable(button: Locator): Promise<void> {
  await button.scrollIntoViewIfNeeded();
  await expect(button).toBeInViewport();
  await button.click({ trial: true });
}

async function expectBarListsAndZoomOutReachable(page: Page): Promise<void> {
  const bar = page.getByRole("region", { name: "Selected unit and turn" });
  for (const listName of ["Your units", "Your settlements"]) {
    const buttons = bar.getByRole("list", { name: listName }).getByRole("button");
    await expect(buttons.first()).toBeVisible();
    for (const button of await buttons.all()) {
      await expectReachable(button);
    }
  }
  await expectReachable(mapViewButtons(page).getByRole("button", { name: "Zoom out" }));
}

async function clippedTrackTexts(page: Page): Promise<ReadonlyArray<string>> {
  return page
    .getByRole("definition")
    .or(page.getByRole("term"))
    .evaluateAll((elements) =>
      elements
        .filter((element) => element.scrollWidth > element.clientWidth)
        .map((element) => element.textContent),
    );
}

async function expectADrawingOfEachSelectedHex(page: Page): Promise<void> {
  const bar = page.getByRole("region", { name: "Selected unit and turn" });
  const drawing = selectedTilePanel(page).locator("canvas");
  const drawings: string[] = [];
  for (const listName of ["Your units", "Your settlements"]) {
    for (const button of await bar
      .getByRole("list", { name: listName })
      .getByRole("button")
      .all()) {
      await button.click();
      await expect.poll(async () => coloursIn(drawing)).toBeGreaterThan(COLOURS_OF_A_DRAWN_TILE);
      drawings.push(await drawing.evaluate((canvas: HTMLCanvasElement) => canvas.toDataURL()));
    }
  }
  expect(new Set(drawings).size).toBe(HEXES_WITH_OWN_PIECES);
}

async function screenshotWholeAndClose(page: Page, testInfo: TestInfo): Promise<void> {
  await showWholeFog(page);
  await steadyMapPicture(page);
  await checkScreen(page, testInfo, "island-whole");
  for (let step = 0; step < CLOSE_ZOOM_STEPS; step += 1) {
    await mapViewButtons(page).getByRole("button", { name: "Zoom in" }).click();
  }
  await steadyMapPicture(page);
  await checkScreen(page, testInfo, "island-close");
}

test("the island shows every land type, unit, settlement and domestication at whole-map and close zoom", async ({
  page,
  browser,
  baseURL,
  request,
}, testInfo) => {
  test.setTimeout(120_000);
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  const code = await createRoom(ann);
  await joinRoom(bob, code);
  await acceptMatch([ann, bob]);
  const [first] = await inTurnOrder(ann, bob);
  const { state } = await readRoomState(request, code, PLAYERS_IN_ROOM);
  await showMadeUpView(first.page, viewFor(islandMatch(state), state.turn, 0));
  const boards = first.page.getByRole("list", { name: "Boards on the map" });
  await expect(boards).toContainText("field of grain");
  await expect(boards).toContainText("pen of animals; ");
  await screenshotWholeAndClose(first.page, testInfo);
  await expectADrawingOfEachSelectedHex(first.page);
  await checkScreen(first.page, testInfo, "selected-hex");
  expect(await clippedTrackTexts(first.page)).toEqual([]);
  await expectBarListsAndZoomOutReachable(first.page);
});
