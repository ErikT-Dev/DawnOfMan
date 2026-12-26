import { expect } from "@playwright/test";
import type { GameState } from "../src/rules/GameState";
import { viewFor } from "../src/rules/viewFor";
import type { HexKey } from "../src/shared/HexKey";
import type { PlayerView } from "../src/shared/PlayerView";
import { checkScreen } from "./checkScreen";
import { partlyDiscoveredIsland } from "./partlyDiscoveredIsland";
import { showMadeUpView } from "./showMadeUpView";
import { startMatchOfTwo } from "./startMatchOfTwo";
import { steadyMapPicture } from "./steadyMapPicture";
import { test } from "./test";
import { tilesToChoose } from "./tilesToChoose";
import { tilesToChooseUnder } from "./tilesToChooseUnder";

const ACTION_FOR_EVERY_CHOICE = 3;
const UNLOCKED = ["hex exhaustion", "domestication"] as const;

function shownMatch(): GameState {
  const shown = partlyDiscoveredIsland();
  const tribes = shown.tribes.map((tribe) => ({
    ...tribe,
    action: ACTION_FOR_EVERY_CHOICE,
    unlocked: UNLOCKED,
    traditions: { ...tribe.traditions, "Free exhaustion": 1 },
  }));
  return { ...shown, tribes };
}

function withEscape(view: PlayerView, by: PlayerView["seat"]): PlayerView {
  const [mover] = view.own.tileChoices.units.filter(({ move }) => move.length > 1);
  const places: ReadonlyArray<HexKey> = mover?.move ?? [];
  const paths = places.map((at) => [at]);
  return {
    ...view,
    waitingChoice: { kind: "escape", by, at: mover?.unit ?? "0,0", paths },
    own: {
      ...view.own,
      tileChoices: {
        ...view.own.tileChoices,
        units: [],
        exhaust: [],
        recover: [],
        homeTerrain: [],
        escape: places.map((at) => ({ at, path: [at] })),
      },
    },
  };
}

test("a player chooses tiles on the map for actions, a tradition and an escape", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(120_000);
  await startMatchOfTwo(browser, page, baseURL);
  const state = shownMatch();
  const view = viewFor(state, state.turn, 0);
  const tiles = tilesToChoose(page);
  const sentence = page.getByRole("status", { name: "Choosing a tile" });

  await test.step("the tiles to exhaust glow, and the button on one takes the action", async () => {
    await showMadeUpView(page, view);
    await page
      .getByRole("list", { name: "Your units", exact: true })
      .getByRole("button")
      .first()
      .click();
    await checkScreen(page, testInfo, "actions-with-a-tile");
    await page.getByRole("button", { name: "Exhaust a tile" }).click();
    await expect(tiles).toHaveCount(view.own.tileChoices.exhaust.length);
    await expect.poll(() => tilesToChooseUnder(page, sentence)).toBe(0);
    await tiles.first().click();
    await expect(tiles.first()).toHaveText("Exhaust");
    await steadyMapPicture(page);
    await checkScreen(page, testInfo, "tile-to-exhaust");
    await page.getByRole("button", { name: "Cancel" }).click();
    await expect(page.getByRole("button", { name: "Exhaust a tile" })).toBeVisible();
  });
  await test.step("the home terrain is chosen by keyboard once its window has closed", async () => {
    await page.getByRole("button", { name: "Traditions" }).focus();
    await page.keyboard.press("Enter");
    await page.getByRole("button", { name: "Adopt Choose home terrain" }).focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("dialog", { name: "Traditions" })).toHaveCount(0);
    await expect(tiles.first()).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(tiles.first()).toHaveText("Adopt");
    await page.keyboard.press("Escape");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button", { name: "Cancel" })).toHaveCount(0);
  });
  await test.step("an escape glows without a button to cancel it", async () => {
    const escaping = withEscape(view, view.seat);
    await showMadeUpView(page, escaping);
    await expect(tiles).toHaveCount(escaping.own.tileChoices.escape.length);
    await expect.poll(() => tilesToChooseUnder(page, sentence)).toBe(0);
    await tiles.first().click();
    await expect(tiles.first()).toHaveText("Escape");
    await expect(page.getByRole("button", { name: "Cancel" })).toHaveCount(0);
    await steadyMapPicture(page);
    await checkScreen(page, testInfo, "tile-to-escape-to");
  });
});
