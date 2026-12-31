import { expect, type Page } from "@playwright/test";
import { viewFor } from "../src/rules/viewFor";
import { checkScreen } from "./checkScreen";
import { clearSelection } from "./clearSelection";
import { clickTargetsUnder24Pixels } from "./clickTargetsUnder24Pixels";
import { islandWithPieces } from "./islandWithPieces";
import { ownUnits } from "./ownUnits";
import { selectInList } from "./selectInList";
import { showMadeUpView } from "./showMadeUpView";
import { startMatchOfTwo } from "./startMatchOfTwo";
import { steadyMapPicture } from "./steadyMapPicture";
import { test } from "./test";
import { tribeList } from "./tribeList";

const MOST_LINES = 2;
const TRIBES = [
  { name: "2-units", units: 2, settlements: 0, firstShows: /^Human in /u },
  { name: "4-units", units: 4, settlements: 3, firstShows: /^Human/u },
  { name: "6-units", units: 6, settlements: 3, firstShows: /^Human$/u },
  { name: "many-settlements", units: 6, settlements: 24, firstShows: /^$/u },
] as const;

async function linesOfTheTribe(page: Page): Promise<number> {
  const tops = await tribeList(page)
    .getByRole("button")
    .evaluateAll((buttons) =>
      buttons.map((button) => Math.round(button.getBoundingClientRect().top)),
    );
  return new Set(tops).size;
}

async function doesTheListScroll(page: Page): Promise<boolean> {
  return tribeList(page).evaluate((list) => list.scrollHeight > list.clientHeight);
}

async function heightOfTheBar(page: Page): Promise<number> {
  const bar = page.getByRole("region", { name: "Selected unit and turn" });
  return (await bar.boundingBox())?.height ?? Number.NaN;
}

test("the list of the tribe stays on two lines and shows less as it grows", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(180_000);
  await startMatchOfTwo(browser, page, baseURL);
  const height = await heightOfTheBar(page);

  for (const { name, units, settlements, firstShows } of TRIBES) {
    await test.step(`${name}, without and with Scout`, async () => {
      const state = islandWithPieces({ units, settlements });
      await showMadeUpView(page, viewFor(state, state.turn, 0));
      const entries = tribeList(page).getByRole("button");
      await expect(entries).toHaveCount(units + settlements);
      const scout = page.getByRole("button", { name: "Scout", exact: true });
      for (const isUnitSelected of [false, true]) {
        if (isUnitSelected) {
          await selectInList(ownUnits(page).last());
        } else {
          await clearSelection(page);
        }
        await expect(scout).toHaveCount(isUnitSelected ? 1 : 0);
        expect(await doesTheListScroll(page)).toBe(name === "many-settlements");
        if (name !== "many-settlements") {
          expect(await linesOfTheTribe(page)).toBeLessThanOrEqual(MOST_LINES);
        }
        expect(await heightOfTheBar(page)).toBe(height);
        expect(await clickTargetsUnder24Pixels(page)).toEqual([]);
        await expect(entries.first()).toHaveAccessibleName(/^1, Human in [A-Z][a-z]+, tapped$/u);
      }
      await steadyMapPicture(page);
      await checkScreen(page, testInfo, name);
      await expect(entries.first()).toHaveText(firstShows, { useInnerText: true });
      await entries.last().hover();
      if (name === "many-settlements") {
        await expect(page.getByRole("tooltip")).toHaveText(/^City in [A-Z]/u);
      }
      await ownUnits(page).first().hover();
      await expect(page.getByRole("tooltip")).toHaveText(/^Human in [A-Z][a-z]+, tapped$/u);
      await ownUnits(page).last().click();
    });
  }
});
