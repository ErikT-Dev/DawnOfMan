import { expect, type Page } from "@playwright/test";
import type { GameState } from "../src/rules/GameState";
import { viewFor } from "../src/rules/viewFor";
import { EVENT_CARDS } from "../src/shared/EVENT_CARDS";
import { checkScreen } from "./checkScreen";
import { clearSelection } from "./clearSelection";
import { clickTargetsUnder24Pixels } from "./clickTargetsUnder24Pixels";
import { coveredLabels } from "./coveredLabels";
import { islandWithAUnitOn } from "./islandWithAUnitOn";
import { mapViewButtons } from "./mapViewButtons";
import { ownUnits } from "./ownUnits";
import { selectInList } from "./selectInList";
import { showMadeUpView } from "./showMadeUpView";
import { startMatchOfTwo } from "./startMatchOfTwo";
import { steadyMapPicture } from "./steadyMapPicture";
import { tabTo } from "./tabTo";
import { test } from "./test";
import { tilesToChoose } from "./tilesToChoose";

const ZOOM_STEPS = 9;
const EXPLANATION =
  "Inhospitable If this unit is still here when you end your turn, you lose 2 Health. It cannot forage or hunt here.";

function withAUnitInAStorm(): GameState {
  const island = islandWithAUnitOn(({ forage }) => forage === "Food", { food: 3, health: 5 });
  const [unit] = island.tribes.find(({ seat }) => seat === island.turn)?.units ?? [];
  const land = island.hexes.find(({ at }) => at === unit?.at)?.land;
  return {
    ...island,
    events: [EVENT_CARDS.find((card) => card === land) ?? "Empty", "Empty", "Empty"],
  };
}

async function expectMarksAtEveryZoom(page: Page, count: number): Promise<void> {
  const marks = page.getByRole("button", { name: /^Inhospitable: / });
  for (const direction of ["Zoom in", "Zoom out"]) {
    for (let step = 0; step < ZOOM_STEPS; step += 1) {
      await expect(marks).toHaveCount(count);
      expect(await coveredLabels(marks, tilesToChoose(page))).toEqual([]);
      expect(await clickTargetsUnder24Pixels(page)).toEqual([]);
      await mapViewButtons(page).getByRole("button", { name: direction }).click();
    }
  }
}

test("a red mark warns of each unit on an Inhospitable tile", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(120_000);
  await startMatchOfTwo(browser, page, baseURL);
  const island = withAUnitInAStorm();
  const view = viewFor(island, island.turn, 0);
  const marked = view.own.eventHints.onInhospitable.length;
  const marks = page.getByRole("button", { name: /^Inhospitable: / });
  const explanation = page.getByRole("tooltip");

  await test.step("the marks show with nothing selected and say what happens there", async () => {
    await showMadeUpView(page, view);
    await clearSelection(page);
    expect(marked).toBeGreaterThan(0);
    await expect(marks).toHaveCount(marked);
    await steadyMapPicture(page);
    await checkScreen(page, testInfo, "inhospitable-marks");
    await marks.first().hover();
    await expect(explanation).toHaveText(EXPLANATION);
    await expect(explanation).toBeInViewport({ ratio: 1 });
    await checkScreen(page, testInfo, "inhospitable-explained");
    await page.mouse.move(0, 0);
    await expect(explanation).toHaveCount(0);
  });
  await test.step("the keyboard reaches a mark, which says the same", async () => {
    await tabTo(page, marks.first());
    await expect(explanation).toHaveText(EXPLANATION);
  });
  await test.step("the marks leave the Move labels free at every zoom", async () => {
    await selectInList(ownUnits(page).first());
    await expect(tilesToChoose(page).first()).toBeVisible();
    await expectMarksAtEveryZoom(page, marked);
  });
});
