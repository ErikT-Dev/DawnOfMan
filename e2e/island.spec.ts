import { expect, type Page, type TestInfo } from "@playwright/test";
import { viewFor } from "../src/rules/viewFor";
import { acceptMatch } from "./acceptMatch";
import { checkScreen } from "./checkScreen";
import { createRoom } from "./createRoom";
import { inTurnOrder } from "./inTurnOrder";
import { islandMatch } from "./islandMatch";
import { joinRoom } from "./joinRoom";
import { mapViewButtons } from "./mapViewButtons";
import { playerOn } from "./playerOn";
import { readRoomState } from "./readRoomState";
import { secondWindow } from "./secondWindow";
import { showMadeUpView } from "./showMadeUpView";
import { steadyMapPicture } from "./steadyMapPicture";
import { test } from "./test";

const PLAYERS_IN_ROOM = 2;
const CLOSE_ZOOM_STEPS = 2;

async function screenshotWholeAndClose(page: Page, testInfo: TestInfo): Promise<void> {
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
});
