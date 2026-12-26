import { expect, type Page } from "@playwright/test";
import { checkAccountScreen } from "./checkAccountScreen";
import { chooseUsername } from "./chooseUsername";
import { joinARoomThatIsNotThere } from "./joinARoomThatIsNotThere";
import { MADE_UP_SAVED_GAMES } from "./MADE_UP_SAVED_GAMES";
import { playerOn } from "./playerOn";
import { showSavedGames } from "./showSavedGames";
import { test } from "./test";

const HOME_PICTURE = /\/backgrounds\/(\w+)\.webp$/u;

function notePicturesLoadedBy(page: Page): Set<string> {
  const pictures = new Set<string>();
  page.on("request", (request) => {
    const name = HOME_PICTURE.exec(request.url())?.[1];
    if (name !== undefined) {
      pictures.add(name);
    }
  });
  return pictures;
}

test("the first visit shows the sunrise hunt on every screen, and the next visit another picture", async ({
  page,
}) => {
  const firstVisit = notePicturesLoadedBy(page);
  await page.goto("/", { waitUntil: "networkidle" });
  await page.goto("/privacy/", { waitUntil: "networkidle" });
  await page.reload({ waitUntil: "networkidle" });
  expect([...firstVisit]).toEqual(["dawn"]);

  const nextTab = await page.context().newPage();
  const nextVisit = notePicturesLoadedBy(nextTab);
  await nextTab.goto("/", { waitUntil: "networkidle" });
  expect(["camp", "cave"]).toContain([...nextVisit].join());
});

for (const picture of ["dawn", "camp", "cave"]) {
  test(`the lobby is easy to read on the ${picture} picture`, async ({ page }, testInfo) => {
    await page.addInitScript((name) => {
      window.sessionStorage.setItem("dawn-of-man.home-picture", name);
    }, picture);
    await showSavedGames(page, MADE_UP_SAVED_GAMES);
    const loaded = notePicturesLoadedBy(page);
    await page.goto("/");
    await chooseUsername(playerOn(page, "Ann"));
    await joinARoomThatIsNotThere(page);
    await page.reload({ waitUntil: "networkidle" });
    const games = page.getByRole("region", { name: "Saved games" });
    await expect(games.getByRole("button", { name: /^Continue match/u })).toHaveCount(3);
    expect([...loaded]).toEqual([picture]);
    await checkAccountScreen(page, testInfo, `lobby-on-${picture}`);
  });
}
