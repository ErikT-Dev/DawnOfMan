import { expect, type Page } from "@playwright/test";
import { viewFor } from "../src/rules/viewFor";
import { checkScreen } from "./checkScreen";
import { dragMap } from "./dragMap";
import { mapViewButtons } from "./mapViewButtons";
import { partlyDiscoveredIsland } from "./partlyDiscoveredIsland";
import { plainBlocksOf } from "./plainBlocksOf";
import { showMadeUpView } from "./showMadeUpView";
import { showOnlyTheMap } from "./showOnlyTheMap";
import { showWholeFog } from "./showWholeFog";
import { startMatchOfTwo } from "./startMatchOfTwo";
import { steadyMapPicture } from "./steadyMapPicture";
import { test } from "./test";

const DRAGS_TO_A_CORNER = 6;
const STEPS_TO_ZOOM_IN = 2;
const WIDE_WINDOW = { width: 2560, height: 720 } as const;
const HIGH_WINDOW = { width: 1280, height: 1440 } as const;
const CORNERS = [
  { across: 1, down: 1 },
  { across: -1, down: 1 },
  { across: -1, down: -1 },
  { across: 1, down: -1 },
] as const;

async function expectFogEverywhere(page: Page, place: string): Promise<void> {
  const style = await showOnlyTheMap(page);
  await steadyMapPicture(page);
  const map = await page.screenshot();
  await style.evaluate((added) => {
    added.parentNode?.removeChild(added);
  });
  expect(await plainBlocksOf(page, map), place).toEqual([]);
}

test("the fog fills the screen at the widest zoom, in every corner and in every window", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(180_000);
  await startMatchOfTwo(browser, page, baseURL);
  const island = partlyDiscoveredIsland();
  await showMadeUpView(page, viewFor(island, island.turn, 0));
  await showWholeFog(page);
  await steadyMapPicture(page);
  await checkScreen(page, testInfo, "fog-at-the-widest-zoom");
  await expectFogEverywhere(page, "at the widest zoom");

  for (let step = 0; step < STEPS_TO_ZOOM_IN; step += 1) {
    await mapViewButtons(page).getByRole("button", { name: "Zoom in" }).click();
  }
  for (const corner of CORNERS) {
    await dragMap(page, corner, DRAGS_TO_A_CORNER);
    await expectFogEverywhere(page, `dragged ${JSON.stringify(corner)}`);
  }
  await checkScreen(page, testInfo, "fog-in-a-corner");

  await showWholeFog(page);
  for (const size of [WIDE_WINDOW, HIGH_WINDOW]) {
    await page.setViewportSize(size);
    await expectFogEverywhere(page, `in a window of ${JSON.stringify(size)}`);
  }
});
