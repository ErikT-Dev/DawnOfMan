import { expect, type Page } from "@playwright/test";
import { hexNeighbours } from "../src/client/hexNeighbours";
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
import { unitButtonsOnMap } from "./unitButtonsOnMap";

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

const TILES_AROUND = 6;

function plentyBesideEasyGoing(isWestInAStorm: boolean): GameState {
  const island = islandWithAUnitOn(({ forage }) => forage === "Food", { food: 3, health: 5 });
  const [unit, second] = island.tribes.find(({ seat }) => seat === island.turn)?.units ?? [];
  const middle = unit?.at ?? "0,0";
  const around = hexNeighbours(middle);
  const west = around[3];
  const hexes = island.hexes.map((hex): GameState["hexes"][number] => {
    if (hex.at === middle) {
      return { ...hex, land: "Forest", extra: "Herds" };
    }
    if (hex.at === west && isWestInAStorm) {
      return { ...hex, land: "Tundra", extra: "Grains" };
    }
    return around.includes(hex.at) ? { ...hex, land: "Meadows", extra: "Grains" } : hex;
  });
  const tribes = island.tribes.map((tribe) => ({
    ...tribe,
    settlements: tribe.settlements.filter(({ at }) => !around.includes(at)),
    domesticated: tribe.domesticated.filter(({ at }) => !around.includes(at)),
    units: tribe.units
      .filter(({ at }) => !around.includes(at))
      .map((own) =>
        isWestInAStorm && own.at === second?.at && west !== undefined ? { ...own, at: west } : own,
      ),
  }));
  return { ...island, hexes, tribes, events: ["Tundra", "Meadows", "Herds"] };
}

async function expectNoLabelCoveredAtAnyZoom(page: Page): Promise<void> {
  const marks = page.getByRole("button", { name: /^Inhospitable: / });
  for (const direction of ["Zoom in", "Zoom out"]) {
    for (let step = 0; step < ZOOM_STEPS; step += 1) {
      expect(await coveredLabels(unitButtonsOnMap(page), tilesToChoose(page))).toEqual([]);
      expect(await coveredLabels(tilesToChoose(page), marks)).toEqual([]);
      expect(await coveredLabels(unitButtonsOnMap(page), marks)).toEqual([]);
      expect(await clickTargetsUnder24Pixels(page)).toEqual([]);
      await mapViewButtons(page).getByRole("button", { name: direction }).click();
    }
  }
}

test("free moves and Plenty's extras stand on the labels and say why", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(150_000);
  await startMatchOfTwo(browser, page, baseURL);
  const explanation = page.getByRole("tooltip");
  const buttons = unitButtonsOnMap(page);
  const free = tilesToChoose(page).filter({ hasText: /^Move \(free\)$/u });

  await test.step("a Human on a Plenty tile has free moves all around", async () => {
    const island = plentyBesideEasyGoing(false);
    await showMadeUpView(page, viewFor(island, island.turn, 0));
    await selectInList(ownUnits(page).first());
    await expect(buttons).toHaveText(["Forage +1", "Hunt +1"]);
    await expect(free).toHaveCount(TILES_AROUND);
    await steadyMapPicture(page);
    await checkScreen(page, testInfo, "events-on-the-labels");
  });
  await test.step("each label says what the event does, by mouse and by keyboard", async () => {
    await free.first().hover();
    await expect(explanation).toHaveText(/^Easy going This move is free: /u);
    await expect(explanation).toBeInViewport({ ratio: 1 });
    await checkScreen(page, testInfo, "free-move-explained");
    await page.mouse.move(0, 0);
    await expect(explanation).toHaveCount(0);
    await tabTo(page, buttons.first());
    await expect(explanation).toHaveText("Plenty Foraging here gives 1 Food more.");
    await expect(explanation).toBeInViewport({ ratio: 1 });
    await checkScreen(page, testInfo, "plenty-explained");
  });
  await test.step("no label covers another at any zoom", async () => {
    await expectNoLabelCoveredAtAnyZoom(page);
  });
  await test.step("nor the red mark of the tile at the left", async () => {
    await page.reload();
    const island = plentyBesideEasyGoing(true);
    await showMadeUpView(page, viewFor(island, island.turn, 0));
    await selectInList(ownUnits(page).first());
    await expect(buttons).toHaveText(["Forage +1", "Hunt +1"]);
    await expect(page.getByRole("button", { name: /^Inhospitable: / })).toHaveCount(1);
    await expect(free).toHaveCount(TILES_AROUND - 1);
    await steadyMapPicture(page);
    await checkScreen(page, testInfo, "extras-beside-a-red-mark");
    await expectNoLabelCoveredAtAnyZoom(page);
  });
});
