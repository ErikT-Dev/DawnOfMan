import { expect } from "@playwright/test";
import { hexNeighbours } from "../src/client/hexNeighbours";
import { createMatch } from "../src/rules/createMatch";
import { viewFor } from "../src/rules/viewFor";
import type { PlayerView } from "../src/shared/PlayerView";
import { checkScreen } from "./checkScreen";
import { differingPixels } from "./differingPixels";
import { islandMatch } from "./islandMatch";
import { partlyDiscovered } from "./partlyDiscovered";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { showMadeUpView } from "./showMadeUpView";
import { startMatch } from "./startMatch";
import { steadyMapPicture } from "./steadyMapPicture";
import { test } from "./test";

const ISLAND_SEED = 11;
const PIXELS_ON_EDGES_BETWEEN_MODELS = 20;

function withoutLandOutOfSight(view: PlayerView): PlayerView {
  const discovered = view.hexes.filter((hex) => hex.kind === "face_up").map((hex) => hex.at);
  const hexes = view.hexes.filter(
    (hex) =>
      hex.kind === "face_up" || hexNeighbours(hex.at).some((next) => discovered.includes(next)),
  );
  return { ...view, hexes };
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
  const view = viewFor(partlyDiscovered(islandMatch(state)), state.turn, 0);
  const inSight = withoutLandOutOfSight(view);
  expect(inSight.hexes.length).toBeLessThan(view.hexes.length);
  await showMadeUpView(ann.page, view);
  await showMadeUpView(bob.page, inSight);
  const wholeView = await steadyMapPicture(ann.page);
  await checkScreen(ann.page, testInfo, "undiscovered-map");
  const viewInSight = await steadyMapPicture(bob.page);
  expect(await differingPixels(ann.page, wholeView, viewInSight)).toBeLessThan(
    PIXELS_ON_EDGES_BETWEEN_MODELS,
  );
});
