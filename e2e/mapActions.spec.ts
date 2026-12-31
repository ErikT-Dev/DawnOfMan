import { expect, type Page } from "@playwright/test";
import { hexNeighbours } from "../src/client/hexNeighbours";
import type { GameState } from "../src/rules/GameState";
import { viewFor } from "../src/rules/viewFor";
import { checkScreen } from "./checkScreen";
import { clickTargetsUnder24Pixels } from "./clickTargetsUnder24Pixels";
import { islandWithAUnitOn } from "./islandWithAUnitOn";
import { mapViewButtons } from "./mapViewButtons";
import { ownUnits } from "./ownUnits";
import { selectByKeyboard } from "./selectByKeyboard";
import { selectInList } from "./selectInList";
import { sentIntents } from "./sentIntents";
import { showMadeUpView } from "./showMadeUpView";
import { startMatchOfTwo } from "./startMatchOfTwo";
import { steadyMapPicture } from "./steadyMapPicture";
import { tabTo } from "./tabTo";
import { test } from "./test";
import { tileBelow } from "./tileBelow";
import { tilesToChoose } from "./tilesToChoose";
import { unitButtonsOnMap } from "./unitButtonsOnMap";
import { withFogBesideFirstUnit } from "./withFogBesideFirstUnit";

const ZOOM_STEPS = 9;
const ENOUGH = { food: 3, health: 5 } as const;

function onFoodTile(): GameState {
  return islandWithAUnitOn(({ forage }) => forage === "Food", ENOUGH);
}

function shortOfFood(): GameState {
  return islandWithAUnitOn(({ forage }) => forage === "Birth", { food: 1, health: 8 });
}

function withoutFood(): GameState {
  return islandWithAUnitOn(({ forage }) => forage === "Food", { food: 0, health: 8 });
}

function onPlentyTile(): GameState {
  const island = islandWithAUnitOn(({ forage }) => forage === "Birth", { food: 6, health: 5 });
  const [unit] = island.tribes.find(({ seat }) => seat === island.turn)?.units ?? [];
  const tile = island.hexes.find(({ at }) => at === unit?.at);
  if (tile === undefined) {
    throw new Error("the unit stands on no tile");
  }
  const tribes = island.tribes.map((tribe) => ({
    ...tribe,
    resources: { ...tribe.resources, Skill: 3, Morale: 3 },
  }));
  return { ...island, tribes, events: ["Empty", "Empty", tile.extra] };
}

async function selectFirstUnitOf(page: Page, island: GameState): Promise<void> {
  await showMadeUpView(page, viewFor(island, island.turn, 0));
  await selectInList(ownUnits(page).first());
}

async function coveredLabels(page: Page): Promise<ReadonlyArray<string>> {
  const places = await Promise.all(
    [unitButtonsOnMap(page), tilesToChoose(page)].map((buttons) =>
      buttons.evaluateAll((elements) =>
        elements.flatMap((element) =>
          [element, ...element.querySelectorAll("span")].map((painted) => {
            const { left, right, top, bottom } = painted.getBoundingClientRect();
            return { name: element.getAttribute("aria-label"), left, right, top, bottom };
          }),
        ),
      ),
    ),
  );
  const [ofUnit = [], ofTiles = []] = places;
  return ofUnit.flatMap((button, index) =>
    [...ofUnit.slice(index + 1), ...ofTiles]
      .filter(
        (other) =>
          other.name !== button.name &&
          button.left < other.right &&
          other.left < button.right &&
          button.top < other.bottom &&
          other.top < button.bottom,
      )
      .map((other) => `${button.name ?? ""} covers ${other.name ?? ""}`),
  );
}

async function expectNothingCoveredAtAnyZoom(page: Page): Promise<void> {
  const view = mapViewButtons(page);
  for (const direction of ["Zoom in", "Zoom out"]) {
    for (let step = 0; step < ZOOM_STEPS; step += 1) {
      expect(await coveredLabels(page)).toEqual([]);
      expect(await clickTargetsUnder24Pixels(page)).toEqual([]);
      await view.getByRole("button", { name: direction }).click();
    }
  }
}

test("a player forages and hunts with the buttons beside a unit on the map", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(150_000);
  await startMatchOfTwo(browser, page, baseURL);
  const sentForages = sentIntents(page, "forage");
  const sentHunts = sentIntents(page, "hunt");
  const buttons = unitButtonsOnMap(page);

  await test.step("Forage and Hunt stand above the unit and cover no other label at any zoom", async () => {
    await selectFirstUnitOf(page, onFoodTile());
    await expect(buttons).toHaveText(["Forage", "Hunt"]);
    await steadyMapPicture(page);
    await checkScreen(page, testInfo, "unit-actions-on-the-map");
    await expectNothingCoveredAtAnyZoom(page);
  });
  await test.step("one click hunts, and one click forages", async () => {
    await page.reload();
    await selectInList(ownUnits(page).first());
    await buttons.last().click();
    await expect.poll(() => sentHunts().length).toBe(1);
    await page.reload();
    await selectInList(ownUnits(page).first());
    await buttons.first().dblclick();
    await expect.poll(() => sentForages().length).toBe(1);
  });
  await test.step("the button says what missing Food costs", async () => {
    await selectFirstUnitOf(page, shortOfFood());
    await expect(buttons).toHaveText(["Forage-1 Food -7 Health"]);
    await steadyMapPicture(page);
    await checkScreen(page, testInfo, "missing-food-on-the-map");
    await expectNothingCoveredAtAnyZoom(page);
  });
  await test.step("where there is something to choose, a window asks first, by keyboard too", async () => {
    await page.reload();
    await showMadeUpView(page, viewFor(onPlentyTile(), onPlentyTile().turn, 0));
    await selectByKeyboard(ownUnits(page).first());
    await tabTo(page, buttons.first());
    await page.keyboard.press("Enter");
    const asked = page.getByRole("dialog", { name: "Forage" });
    await expect(asked).toBeVisible();
    await checkScreen(page, testInfo, "forage-question");
    await page.keyboard.press("Escape");
    await expect(asked).toHaveCount(0);
    await expect(buttons.first()).toBeFocused();
    await page.keyboard.press("Enter");
    await asked.getByRole("button", { name: "Culture", exact: true }).click();
    await asked.getByRole("button", { name: "Skill", exact: true }).click();
    await asked.getByRole("button", { name: "Forage", exact: true }).click();
    await expect(asked).toHaveCount(0);
    await expect
      .poll(() => sentForages().at(-1))
      .toMatchObject({ choice: "Culture", makeRoom: "Skill" });
  });
});

test("a player scouts with the buttons on the undiscovered tiles beside a unit", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(180_000);
  await startMatchOfTwo(browser, page, baseURL);
  const sent = sentIntents(page, "start_scouting");
  const scouts = unitButtonsOnMap(page).filter({ hasText: /^Scout/u });

  for (const tiles of [3, 6]) {
    await test.step(`${String(tiles)} undiscovered tiles have a button each, which covers no other label at any zoom`, async () => {
      await selectFirstUnitOf(page, withFogBesideFirstUnit(onFoodTile(), tiles));
      await expect(scouts).toHaveCount(tiles);
      await steadyMapPicture(page);
      await checkScreen(page, testInfo, `scout-on-${String(tiles)}-tiles`);
      await expectNothingCoveredAtAnyZoom(page);
    });
  }
  await test.step("each button says what missing Food costs", async () => {
    await selectFirstUnitOf(page, withFogBesideFirstUnit(withoutFood(), 6));
    await expect(scouts).toHaveText(Array<string>(6).fill("Scout-1 Health"));
    await steadyMapPicture(page);
    await checkScreen(page, testInfo, "scout-with-missing-food");
    await expectNothingCoveredAtAnyZoom(page);
  });
  await test.step("a click on a tile beside the button does nothing, and a double click on the button scouts once", async () => {
    const island = withFogBesideFirstUnit(onFoodTile(), 6);
    const unit = island.tribes.find(({ seat }) => seat === island.turn)?.units[0]?.at ?? "0,0";
    await selectFirstUnitOf(page, island);
    const west = page.getByRole("button", { name: /^Scout, west of / });
    const { x, y } = await tileBelow(west);
    await page.mouse.click(x, y);
    expect(sent()).toEqual([]);
    await west.dblclick();
    await expect
      .poll(sent)
      .toEqual([expect.objectContaining({ unit, at: hexNeighbours(unit)[3] })]);
  });
});
