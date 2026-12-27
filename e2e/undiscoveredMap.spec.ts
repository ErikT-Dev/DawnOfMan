import { expect, type Locator, type Page } from "@playwright/test";
import { createMatch } from "../src/rules/createMatch";
import type { GameState } from "../src/rules/GameState";
import { hexViewOf } from "../src/rules/hexViewOf";
import { viewFor } from "../src/rules/viewFor";
import type { PlayerView } from "../src/shared/PlayerView";
import { checkScreen } from "./checkScreen";
import { differingPixels } from "./differingPixels";
import { hideDrawnSea } from "./hideDrawnSea";
import { islandMatch } from "./islandMatch";
import { partlyDiscovered } from "./partlyDiscovered";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { showMadeUpView } from "./showMadeUpView";
import { startMatch } from "./startMatch";
import { showWholeFog } from "./showWholeFog";
import { steadyMapPicture } from "./steadyMapPicture";
import { test } from "./test";

const ISLAND_SEED = 11;
const PIXELS_ON_EDGES_BETWEEN_MODELS = 20;

function withLandOutOfSight(view: PlayerView, state: GameState): PlayerView {
  return { ...view, hexes: state.hexes.map((hex) => hexViewOf(hex, state.events)) };
}

function panelsBesideTheMap(page: Page): ReadonlyArray<Locator> {
  return [
    page.getByRole("list", { name: "Event spots" }),
    page.getByRole("region", { name: "Your board" }).locator(".."),
  ];
}

test("the fog looks the same wherever undiscovered land out of sight lies", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(120_000);
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await startMatch(ann, bob);
  const { state } = createMatch(2, ISLAND_SEED, Date.now());
  const discovered = partlyDiscovered(islandMatch(state));
  const inSight = viewFor(discovered, state.turn, 0);
  const whole = withLandOutOfSight(inSight, discovered);
  expect(inSight.hexes.length).toBeLessThan(whole.hexes.length);
  await showMadeUpView(ann.page, whole);
  await showMadeUpView(bob.page, inSight);
  await showWholeFog(ann.page);
  await showWholeFog(bob.page);
  await checkScreen(ann.page, testInfo, "undiscovered-map");
  await hideDrawnSea(ann.page);
  await hideDrawnSea(bob.page);
  const wholeView = await steadyMapPicture(ann.page, panelsBesideTheMap(ann.page));
  const viewInSight = await steadyMapPicture(bob.page, panelsBesideTheMap(bob.page));
  expect(await differingPixels(ann.page, wholeView, viewInSight)).toBeLessThan(
    PIXELS_ON_EDGES_BETWEEN_MODELS,
  );
});
