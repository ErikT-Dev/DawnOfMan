import { expect, type Page } from "@playwright/test";
import { checkAccountScreen } from "./checkAccountScreen";
import { chooseUsername } from "./chooseUsername";
import { joinARoomThatIsNotThere } from "./joinARoomThatIsNotThere";
import { MADE_UP_SAVED_GAMES } from "./MADE_UP_SAVED_GAMES";
import { playerOn } from "./playerOn";
import { showSavedGames } from "./showSavedGames";
import { test } from "./test";

const BACKGROUND = /\/backgrounds\/([\w-]+)\.webp$/u;
const SCREENS = ["/", "/#sign-up", "/privacy/", "/maintenance/", "/test-room/"];

function noteBackgroundsLoadedBy(page: Page): Set<string> {
  const backgrounds = new Set<string>();
  page.on("request", (request) => {
    const name = BACKGROUND.exec(request.url())?.[1];
    if (name !== undefined) {
      backgrounds.add(name);
    }
  });
  return backgrounds;
}

async function backgroundsOf(page: Page, screen: string): Promise<ReadonlyArray<string>> {
  await page.goto("about:blank");
  const backgrounds = noteBackgroundsLoadedBy(page);
  await page.goto(screen, { waitUntil: "networkidle" });
  return [...backgrounds];
}

test("every screen before a match shows the same cave wall, on every visit", async ({ page }) => {
  for (const screen of SCREENS) {
    expect(await backgroundsOf(page, screen), screen).toEqual(["home-wall"]);
  }
  const nextVisit = await page.context().newPage();
  expect(await backgroundsOf(nextVisit, "/")).toEqual(["home-wall"]);
});

test("the painted tent stands beside the site's name", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const tent = page.getByRole("heading", { level: 1, name: "Dawn of Man" }).locator("img");
  await expect(tent).toBeVisible();
  expect(await tent.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
});

test("the lobby is easy to read on the cave wall", async ({ page }, testInfo) => {
  await showSavedGames(page, MADE_UP_SAVED_GAMES);
  await page.goto("/");
  await chooseUsername(playerOn(page, "Ann"));
  await joinARoomThatIsNotThere(page);
  await page.reload({ waitUntil: "networkidle" });
  const games = page.getByRole("region", { name: "Saved games" });
  await expect(games.getByRole("button", { name: /^Continue match/u })).toHaveCount(3);
  await checkAccountScreen(page, testInfo, "lobby-on-cave-wall");
});
