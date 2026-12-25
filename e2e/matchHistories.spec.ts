import { expect, type Locator, type Page } from "@playwright/test";
import { checkAccountScreen } from "./checkAccountScreen";
import { endOfMatchOn } from "./endOfMatchOn";
import { leaveMatch } from "./leaveMatch";
import { MADE_UP_RECORD } from "./MADE_UP_RECORD";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { showMadeUpHistory } from "./showMadeUpHistory";
import { startMatch } from "./startMatch";
import { test } from "./test";

const TEST_TIME_MS = 90_000;
const FULL_RECORD = { name: /^Full record of the match/u };

function historyOn(page: Page): Locator {
  return page.getByRole("region", { name: "Match history" });
}

function recordOn(page: Page): Locator {
  return page.getByRole("region", { name: "Match record" });
}

async function valuesOf(page: Page, row: string): Promise<ReadonlyArray<string>> {
  return recordOn(page)
    .getByRole("row")
    .filter({ has: page.getByRole("rowheader", { name: row, exact: true }) })
    .getByRole("cell")
    .allInnerTexts();
}

test("a visitor finds a match in a player's history and opens its full record", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(TEST_TIME_MS);
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await startMatch(ann, bob);
  const tribes = page.getByRole("list", { name: "Tribes" });
  await tribes.getByRole("link", { name: bob.username }).click();
  await expect(historyOn(page)).toContainText("No ended matches yet.");
  await checkAccountScreen(page, testInfo, "history-over-a-match");
  await page.getByRole("button", { name: "Back to the match" }).click();
  await tribes.getByRole("button", { name: `${bob.username}'s board` }).click();
  await expect(page.getByRole("region", { name: `${bob.username}'s board` })).toBeVisible();
  await leaveMatch(page);
  await expect(endOfMatchOn(bob.page)).toContainText("every other player left the match.");
  await bob.page.getByRole("button", { name: "Match record" }).click();
  const record = bob.page.getByRole("dialog", { name: "Match record" });
  await expect(record.getByRole("columnheader")).toHaveText([bob.username, ann.username]);

  const visitor = await secondWindow(browser, page, baseURL ?? "");
  await visitor.goto("/");
  await visitor
    .getByRole("list", { name: /^Players online/u })
    .getByRole("link", { name: bob.username })
    .click();
  await expect(historyOn(visitor)).toContainText("Won, 1st of 2");
  await historyOn(visitor).getByRole("link", FULL_RECORD).click();
  await expect(recordOn(visitor).getByRole("columnheader")).toHaveText([
    bob.username,
    ann.username,
  ]);
  expect(await valuesOf(visitor, "Result")).toEqual(["Won", "Left in round 1"]);
  expect(await valuesOf(visitor, "Place")).toEqual(["1st", "2nd"]);
  expect(await valuesOf(visitor, "Age")).toEqual(["0", "0"]);
  await recordOn(visitor).getByRole("link", { name: ann.username, exact: true }).click();
  await expect(historyOn(visitor)).toContainText("Left, 2nd of 2");
});

test("a long match history and a record of four players keep to the screen", async ({
  page,
}, testInfo) => {
  await showMadeUpHistory(page);
  const player = MADE_UP_RECORD.players[0]?.player;
  await page.goto(`/#/player/${player?.account ?? ""}`);
  await expect(page.getByRole("link", FULL_RECORD)).toHaveCount(20);
  await checkAccountScreen(page, testInfo, "long-history");
  await page.getByRole("button", { name: "Show more matches" }).click();
  await expect(page.getByRole("link", FULL_RECORD)).toHaveCount(21);
  await page.getByRole("link", FULL_RECORD).first().click();
  await expect(recordOn(page)).toBeFocused();
  await expect(recordOn(page).getByRole("columnheader")).toHaveCount(4);
  await checkAccountScreen(page, testInfo, "record-of-four");
  await page.getByRole("link", { name: /^Back to the match history/u }).click();
  await expect(page.getByRole("link", FULL_RECORD)).toHaveCount(21);
});
