import { expect, type Page } from "@playwright/test";
import { createMatch } from "../../src/rules/createMatch";
import { viewFor } from "../../src/rules/viewFor";
import type { PlayerView } from "../../src/shared/PlayerView";
import { islandMatch } from "../islandMatch";
import { mapViewButtons } from "../mapViewButtons";
import { playerOn } from "../playerOn";
import { secondWindow } from "../secondWindow";
import { showMadeUpView } from "../showMadeUpView";
import { showWholeFog } from "../showWholeFog";
import { startMatch } from "../startMatch";
import { test } from "../test";
import { tilesToChoose } from "../tilesToChoose";
import { frameTimesWhile } from "./frameTimesWhile";
import type { MapMovement } from "./MapMovement";
import { ownUnits } from "../ownUnits";
import { ownSettlements } from "../ownSettlements";

const ISLAND_SEED = 11;
const TILES_OF_FOUR_PLAYERS = 84;
const TILES_TO_CHOOSE = 30;
const CITY_WITHOUT_A_UNIT = 2;
const RUNS = 3;
const NEAR_ZOOM_STEPS = 4;
const SETTLING_MS = 1_500;

function shareBelow(times: ReadonlyArray<number>, share: number): number {
  const sorted = [...times].sort((one, other) => one - other);
  return sorted[Math.floor(sorted.length * share)] ?? 0;
}

async function graphicsCardOf(page: Page): Promise<string> {
  return page.evaluate(() => {
    const context = document.createElement("canvas").getContext("webgl2");
    const names = context?.getExtension("WEBGL_debug_renderer_info");
    return names ? String(context?.getParameter(names.UNMASKED_RENDERER_WEBGL)) : "unknown";
  });
}

async function chooseATile(page: Page, isChoosing: boolean): Promise<void> {
  const pieces = isChoosing ? ownUnits(page) : ownSettlements(page);
  await pieces.nth(isChoosing ? 0 : CITY_WITHOUT_A_UNIT).click();
  await expect(tilesToChoose(page)).toHaveCount(isChoosing ? TILES_TO_CHOOSE : 0);
  await page.waitForTimeout(SETTLING_MS);
}

async function report(page: Page, movement: MapMovement): Promise<void> {
  for (let run = 0; run <= RUNS; run += 1) {
    for (const isChoosing of [false, true]) {
      await chooseATile(page, isChoosing);
      const times = await frameTimesWhile(page, movement);
      const middle = shareBelow(times, 0.5).toFixed(1);
      const slow = shareBelow(times, 0.95).toFixed(1);
      const name = run === 0 ? "warming up" : `run ${String(run)}`;
      const tiles = isChoosing ? `${String(TILES_TO_CHOOSE)} tiles to choose` : "no tile to choose";
      console.info(`${movement}, ${tiles}, ${name}: middle ${middle} ms, 95% ${slow} ms`);
    }
  }
}

function withManyTilesToChoose(view: PlayerView): PlayerView {
  const taken = view.tribes.flatMap(({ units }) => units.map(({ at }) => at));
  const tiles = view.hexes.map(({ at }) => at).filter((at) => !taken.includes(at));
  const move = tiles.filter((...[, index]) => index % 2 === 0).slice(0, TILES_TO_CHOOSE);
  const units = view.own.tileChoices.units.map((choices) => ({ ...choices, move }));
  return { ...view, own: { ...view.own, tileChoices: { ...view.own.tileChoices, units } } };
}

const ZOOMS = [
  { zoom: "whole map", stepsIn: 0, movements: ["zooming in and out"] },
  { zoom: "near", stepsIn: NEAR_ZOOM_STEPS, movements: ["dragging", "zooming out and in"] },
] as const;

for (const { zoom, stepsIn, movements } of ZOOMS) {
  test(`the time per drawn frame with every tile open, ${zoom}`, async ({
    page,
    browser,
    baseURL,
  }) => {
    test.setTimeout(300_000);
    await page.emulateMedia({ reducedMotion: "reduce" });
    const ann = playerOn(page, "Ann");
    const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
    await startMatch(ann, bob);
    await bob.page.close();
    const { state } = createMatch(4, ISLAND_SEED, Date.now());
    const view = viewFor(islandMatch(state), state.turn, 0);
    expect(view.hexes.filter((hex) => hex.kind === "face_up")).toHaveLength(TILES_OF_FOUR_PLAYERS);
    await showMadeUpView(page, withManyTilesToChoose(view));
    await showWholeFog(page);
    for (let step = 0; step < stepsIn; step += 1) {
      await mapViewButtons(page).getByRole("button", { name: "Zoom in" }).click();
    }
    console.info(`${test.info().project.name}, ${zoom}, ${await graphicsCardOf(page)}`);
    for (const movement of movements) {
      await report(page, movement);
    }
  });
}
