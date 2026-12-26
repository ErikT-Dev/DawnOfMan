import { expect, type Locator, type Page } from "@playwright/test";
import { createMatch } from "../src/rules/createMatch";
import type { GameState } from "../src/rules/GameState";
import { viewFor } from "../src/rules/viewFor";
import type { PlayerView } from "../src/shared/PlayerView";
import { checkScreen } from "./checkScreen";
import { clickMiddleOfMap } from "./clickMiddleOfMap";
import { differingPixels } from "./differingPixels";
import { inTurnOrder } from "./inTurnOrder";
import { mapViewButtons } from "./mapViewButtons";
import { ownBoard } from "./ownBoard";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { showMadeUpView } from "./showMadeUpView";
import { showWholeFog } from "./showWholeFog";
import { startMatch } from "./startMatch";
import { steadyMapPicture } from "./steadyMapPicture";
import { test } from "./test";

const ARROW_KEYS = ["ArrowUp", "ArrowLeft", "ArrowRight", "ArrowDown"] as const;
const MIDDLE_OF_THE_FOG = "0,0";
const ISLAND_SEED = 11;
const PIXELS_OF_A_MOVED_MAP = 10_000;
const PIXELS_OF_A_STILL_MAP = 20;

async function expectNewPicture(page: Page, cause: string, before: Buffer): Promise<Buffer> {
  const after = await steadyMapPicture(page);
  expect(await differingPixels(page, before, after), `${cause} moves the map`).toBeGreaterThan(
    PIXELS_OF_A_MOVED_MAP,
  );
  return after;
}

async function pictureAfterKeysInTheMenu(page: Page, keys: ReadonlyArray<string>): Promise<Buffer> {
  await page.getByRole("button", { name: "Menu" }).click();
  await expect(page.getByRole("dialog", { name: "Game menu" })).toBeVisible();
  for (const key of [...keys, "Escape"]) {
    await page.keyboard.press(key);
  }
  await expect(page.getByRole("dialog")).toHaveCount(0);
  return steadyMapPicture(page);
}

async function expectButtonsAndArrowKeysMoveTheMap(page: Page): Promise<void> {
  const buttons = mapViewButtons(page).getByRole("button");
  await expect(buttons).toHaveText(["+", "−"]);
  let picture = await steadyMapPicture(page);
  await buttons.first().click();
  picture = await expectNewPicture(page, "+", picture);
  await buttons.last().click();
  picture = await expectNewPicture(page, "−", picture);
  for (const key of ARROW_KEYS) {
    await page.keyboard.press(key);
    picture = await expectNewPicture(page, key, picture);
  }
  const afterAWindow = await pictureAfterKeysInTheMenu(page, []);
  const afterAKeyInAWindow = await pictureAfterKeysInTheMenu(page, ["ArrowLeft"]);
  expect(await differingPixels(page, afterAWindow, afterAKeyInAWindow)).toBeLessThan(
    PIXELS_OF_A_STILL_MAP,
  );
}

function viewWithTheMiddle(state: GameState, isFaceUp: boolean): PlayerView {
  const hexes = state.hexes.map((hex) => ({
    ...hex,
    isFaceUp: hex.at === MIDDLE_OF_THE_FOG ? isFaceUp : true,
  }));
  return viewFor({ ...state, hexes }, state.turn, 0);
}

async function boardRows(panel: Locator): Promise<Readonly<Record<string, string>>> {
  return panel
    .getByLabel("Hex board")
    .evaluate((board) =>
      Object.fromEntries(
        [...board.querySelectorAll("div")].map((row) => [
          row.querySelector("dt")?.textContent ?? "",
          row.querySelector("dd")?.textContent ?? "",
        ]),
      ),
    );
}

async function expectBoardsOnTheMapMatchTheSelectedHex(page: Page): Promise<void> {
  await page
    .getByRole("list", { name: "Your units", exact: true })
    .getByRole("button")
    .first()
    .click();
  const panel = page.getByRole("region", { name: /^Hex \d+, / });
  const hexName = (await panel.getByRole("heading", { level: 2 }).innerText()).trim();
  const rows = await boardRows(panel);
  const forage = rows["Forage type"] === "None" ? "nothing" : (rows["Forage type"] ?? "");
  const gives = rows["Foraging gives"] ?? "";
  const picture = panel.getByRole("img", { name: hexName });
  const pictureName = (await picture.getAttribute("alt")) ?? "";
  expect(pictureName).toContain(
    `${hexName}: ${rows["Food or extra type"] ?? ""}, forage ${forage}`,
  );
  for (const amount of gives === "Nothing" ? ["nothing"] : gives.split(", ")) {
    expect(pictureName).toContain(amount);
  }
  await expect(
    page
      .getByRole("list", { name: "Boards on the map" })
      .getByRole("listitem")
      .filter({ hasText: `${hexName}:` }),
  ).toHaveText(`${pictureName}; selected`);
}

test("the map's boards, the ways to move it and the Learnings read the same as the panels", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(120_000);
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await startMatch(ann, bob);
  const [first] = await inTurnOrder(ann, bob);
  await expect(ownBoard(first.page).getByRole("region", { name: "Learnings" })).toContainText(
    "Nothing learned for good yet.",
  );
  await steadyMapPicture(first.page);
  await checkScreen(first.page, testInfo, "opening-view");
  await expectButtonsAndArrowKeysMoveTheMap(first.page);
  await expectBoardsOnTheMapMatchTheSelectedHex(first.page);
});

test("a click on a discovered tile opens its panel, and one in the fog opens nothing", async ({
  page,
  browser,
  baseURL,
}) => {
  test.setTimeout(120_000);
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await startMatch(ann, bob);
  const { state } = createMatch(2, ISLAND_SEED, Date.now());
  const middle = state.hexes.find((hex) => hex.at === MIDDLE_OF_THE_FOG);
  await showMadeUpView(ann.page, viewWithTheMiddle(state, true));
  await showMadeUpView(bob.page, viewWithTheMiddle(state, false));
  for (const { page: window } of [ann, bob]) {
    await showWholeFog(window);
    await steadyMapPicture(window);
    await clickMiddleOfMap(window);
  }
  const panelName = `Hex ${String(middle?.hex)}, ${middle?.land ?? ""}`;
  await expect(ann.page.getByRole("region", { name: panelName })).toBeVisible();
  await steadyMapPicture(bob.page);
  await expect(bob.page.getByRole("region", { name: /^Hex \d+, / })).toHaveCount(0);
});
