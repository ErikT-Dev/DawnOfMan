import { expect, type Page } from "@playwright/test";
import { createMatch } from "../../src/rules/createMatch";
import { viewFor } from "../../src/rules/viewFor";
import { islandMatch } from "../islandMatch";
import { mapViewButtons } from "../mapViewButtons";
import { playerOn } from "../playerOn";
import { secondWindow } from "../secondWindow";
import { showMadeUpView } from "../showMadeUpView";
import { showWholeFog } from "../showWholeFog";
import { startMatch } from "../startMatch";
import { test } from "../test";
import { frameTimesWhile } from "./frameTimesWhile";

const ISLAND_SEED = 11;
const TILES_OF_FOUR_PLAYERS = 84;
const RUNS = 3;
const NEAR_ZOOM_STEPS = 4;
const SETTLING_MS = 4_000;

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

async function report(
  page: Page,
  zoom: string,
  zooming: "zooming in and out" | "zooming out and in",
): Promise<void> {
  for (const movement of ["dragging", zooming] as const) {
    await frameTimesWhile(page, movement);
    for (let run = 1; run <= RUNS; run += 1) {
      const times = await frameTimesWhile(page, movement);
      const middle = shareBelow(times, 0.5).toFixed(1);
      const slow = shareBelow(times, 0.95).toFixed(1);
      console.info(`${zoom}, ${movement}, run ${String(run)}: middle ${middle} ms, 95% ${slow} ms`);
    }
  }
}

test("the time per drawn frame with every tile open", async ({ page, browser, baseURL }) => {
  test.setTimeout(300_000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await startMatch(ann, bob);
  await bob.page.close();
  const { state } = createMatch(4, ISLAND_SEED, Date.now());
  const view = viewFor(islandMatch(state), state.turn, 0);
  expect(view.hexes.filter((hex) => hex.kind === "face_up")).toHaveLength(TILES_OF_FOUR_PLAYERS);
  await showMadeUpView(page, view);
  await showWholeFog(page);
  await page.waitForTimeout(SETTLING_MS);
  console.info(`${test.info().project.name}, ${await graphicsCardOf(page)}`);
  await report(page, "whole map", "zooming in and out");
  for (let step = 0; step < NEAR_ZOOM_STEPS; step += 1) {
    await mapViewButtons(page).getByRole("button", { name: "Zoom in" }).click();
  }
  await page.waitForTimeout(SETTLING_MS);
  await report(page, "near", "zooming out and in");
});
