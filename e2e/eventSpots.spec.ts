import { expect, type Page } from "@playwright/test";
import { createMatch } from "../src/rules/createMatch";
import type { GameState } from "../src/rules/GameState";
import { viewFor } from "../src/rules/viewFor";
import { EVENT_SPOT_NAMES } from "../src/shared/EVENT_SPOT_NAMES";
import { checkScreen } from "./checkScreen";
import { eventSpotsOnHexes } from "./eventSpotsOnHexes";
import { islandMatch } from "./islandMatch";
import { mapViewButtons } from "./mapViewButtons";
import { matchAt } from "./matchAt";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { showMadeUpView } from "./showMadeUpView";
import { startMatch } from "./startMatch";
import { steadyMapPicture } from "./steadyMapPicture";
import { test } from "./test";
import { UNIT_ON_EVENT_HEX } from "./UNIT_ON_EVENT_HEX";

const ISLAND_SEED = 11;
const STRIPE_COLOURS = ["rgb(143, 111, 208)", "rgb(226, 234, 238)", "rgb(143, 194, 74)"] as const;

function withEventsOnManyTiles(state: GameState): GameState {
  return { ...islandMatch(state), events: ["Meadows", "Forest", "Waterbody"] };
}

async function loadedEventPictures(page: Page): Promise<number> {
  const pictures = page.getByRole("list", { name: "Event spots" }).locator("img");
  const areLoaded = await pictures.evaluateAll((images) =>
    images.map((image) => image instanceof HTMLImageElement && image.naturalWidth > 0),
  );
  return areLoaded.filter(Boolean).length;
}

async function expectStripesInTheEventsColours(page: Page): Promise<void> {
  const stripes = await page
    .getByRole("list", { name: "Event spots" })
    .getByRole("listitem")
    .evaluateAll((spots) =>
      spots.map((spot) => {
        const { backgroundColor, height } = getComputedStyle(spot, "::after");
        return { backgroundColor, isTall: Number.parseFloat(height) >= 4 };
      }),
    );
  expect(stripes).toEqual(
    STRIPE_COLOURS.map((backgroundColor) => ({ backgroundColor, isTall: true })),
  );
}

async function expectCountsOnOneLine(page: Page): Promise<void> {
  const tribe = page.getByRole("list", { name: "Tribes" }).getByRole("listitem").first();
  await expect(page.getByRole("region", { name: "Find on the map" })).toBeVisible();
  await expect(tribe).toContainText(/\d \(\+10\)/u);
  const lines: (number | undefined)[] = [];
  for (const name of ["Influence", "Strength", "Victory points", "Age"]) {
    const icon = tribe.getByRole("img", { name, exact: true });
    await expect(icon).toBeInViewport({ ratio: 1 });
    lines.push((await icon.boundingBox())?.y);
  }
  expect(new Set(lines).size).toBe(1);
}

test("a player sees each event spot's effect on the hexes of its type", async ({
  page,
  browser,
  baseURL,
  request,
}, testInfo) => {
  test.setTimeout(180_000);
  const viewer = await matchAt({ browser, page, baseURL, request }, UNIT_ON_EVENT_HEX);
  await eventSpotsOnHexes(viewer.page);
  await checkScreen(viewer.page, testInfo, "event-spot-on-hex");
});

test("event tiles show their storms, animals and baskets", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(120_000);
  const drawingErrors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error" && message.text().includes("THREE")) {
      drawingErrors.push(message.text());
    }
  });
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await startMatch(ann, bob);
  const { state } = createMatch(2, ISLAND_SEED, Date.now());
  const shown = withEventsOnManyTiles(state);
  await showMadeUpView(page, viewFor(shown, state.turn, 0));
  await mapViewButtons(page).getByRole("button", { name: "Zoom in" }).click();
  await expect.poll(() => loadedEventPictures(page)).toBe(EVENT_SPOT_NAMES.length);
  await steadyMapPicture(page);
  expect(drawingErrors).toEqual([]);
  await expectStripesInTheEventsColours(page);
  await expectCountsOnOneLine(page);
  await checkScreen(page, testInfo, "event-tiles");
});
