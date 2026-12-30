import { expect, type Page } from "@playwright/test";
import type { RoomPlayerView } from "../src/shared/RoomPlayerView";
import { accountIdFor } from "../src/shared/testing/accountIdFor";
import { checkAccountScreen } from "./checkAccountScreen";
import { endMatchOn } from "./endMatchOn";
import { MADE_UP_RECORD } from "./MADE_UP_RECORD";
import { ownBoard } from "./ownBoard";
import { partsWiderThanTheirPlace } from "./partsWiderThanTheirPlace";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { showMadeUpHistory } from "./showMadeUpHistory";
import { startMatch } from "./startMatch";
import { test } from "./test";

const TEST_TIME_MS = 90_000;
const QUESTION_LASTS_MS = 20_000;
const ICON = { picture: "owl", color: "#ffffff", background: "#1a1a1a" } as const;

function playerNamed(username: string, change: Partial<RoomPlayerView> = {}): RoomPlayerView {
  return {
    chatId: null,
    account: accountIdFor(username),
    username,
    icon: ICON,
    isYou: false,
    isOwner: false,
    hasAccepted: false,
    ...change,
  };
}

const YOU = playerNamed("Wwwwwwwwwwwwwwwwwwww", { isYou: true });
const PLAYERS = [YOU, playerNamed("Bob"), playerNamed("Mmmmmmmmmmmmmmmmmmmm")];
const MATCH_PLAYERS = [...PLAYERS, playerNamed("Dee who has left")];

async function expectPaintedCities(page: Page, count: number): Promise<void> {
  const cities = page.getByRole("img", { name: /^A painted city for/u });
  await expect(cities).toHaveCount(count);
  await expect
    .poll(async () =>
      cities.evaluateAll((pictures) =>
        pictures.map((picture) => picture instanceof HTMLImageElement && picture.naturalWidth > 0),
      ),
    )
    .toEqual(Array.from({ length: count }, () => true));
}

test("the end of a match shows the winners, asks for a rematch and lets the player leave", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(TEST_TIME_MS);
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await startMatch(playerOn(page, "Ann"), bob);
  const showRoom = await endMatchOn(page, [1]);
  const end = page.getByRole("region", { name: "The match is over" });
  await expect(end).toContainText("The winner is");
  await expectPaintedCities(page, 1);
  await expect(ownBoard(page).getByLabel("Points")).toHaveText(/^Victory points\d+Age\d+$/u);
  await checkAccountScreen(page, testInfo, "one-winner");
  await page.getByRole("button", { name: "Ask for a rematch" }).click();
  await expect(end.getByRole("alert")).toContainText("A rematch needs an ended match");
  await expect(page.getByRole("button", { name: "Leave room" })).toBeInViewport();
  await checkAccountScreen(page, testInfo, "rematch-refused");
  await page.getByRole("button", { name: "Dismiss" }).click();

  showRoom({
    players: PLAYERS,
    matchPlayers: MATCH_PLAYERS,
    rematchQuestionEndsAt: Date.now() + QUESTION_LASTS_MS,
  });
  await expect(page.getByRole("button", { name: "Decline" })).toBeInViewport({ ratio: 1 });
  await checkAccountScreen(page, testInfo, "rematch-asked");
  showRoom({ players: [{ ...YOU, hasAccepted: true }, ...PLAYERS.slice(1)] });
  await expect(page.getByRole("button", { name: "Accept" })).toHaveCount(0);
  await page.getByRole("button", { name: "Traditions" }).click();
  const window = page.getByRole("dialog", { name: "Traditions" });
  await expect(window.getByRole("button", { name: "Decline" })).toBeInViewport({ ratio: 1 });
  await checkAccountScreen(page, testInfo, "rematch-accepted-in-a-window");
  await window.getByRole("button", { name: "Close" }).click();
  showRoom({ rematchQuestionEndsAt: null });
  await expect(end).toContainText("No rematch started");
  await checkAccountScreen(page, testInfo, "no-rematch");
});

test("the record of an ended match opens in a window over the match", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(TEST_TIME_MS);
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await startMatch(playerOn(page, "Ann"), bob);
  await showMadeUpHistory(page);
  await endMatchOn(page, [1], { recordId: MADE_UP_RECORD.recordId });
  await checkAccountScreen(page, testInfo, "match-record-offered");
  await page.getByRole("button", { name: "Match record" }).click();
  const window = page.getByRole("dialog", { name: "Match record" });
  await expect(window.getByRole("columnheader")).toHaveCount(4);
  expect(await partsWiderThanTheirPlace(window)).toEqual([]);
  await checkAccountScreen(page, testInfo, "match-record");
  await window.getByRole("link").first().click();
  await expect(page.getByRole("region", { name: "Match history" })).toBeVisible();
  await page.getByRole("button", { name: "Back to the match" }).click();
  await window.getByRole("button", { name: "Close" }).click();
  await expect(window).toHaveCount(0);
});

test("a shared win is shown beside the open chat", async ({ page, browser, baseURL }, testInfo) => {
  test.setTimeout(TEST_TIME_MS);
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await startMatch(playerOn(page, "Ann"), bob);
  await endMatchOn(page, [1, 2]);
  await expect(page.getByRole("region", { name: "The match is over" })).toContainText(
    "who share the win",
  );
  await expectPaintedCities(page, 2);
  await page.getByRole("button", { name: "Chat", exact: true }).click();
  await checkAccountScreen(page, testInfo, "shared-win-with-chat");
});

test("four players who share the win have a city each above the question for a rematch", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(TEST_TIME_MS);
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await startMatch(playerOn(page, "Ann"), bob);
  const showRoom = await endMatchOn(page, [1, 2, 3, 4], {
    players: PLAYERS,
    matchPlayers: MATCH_PLAYERS,
  });
  await expectPaintedCities(page, 4);
  await checkAccountScreen(page, testInfo, "four-winners");
  showRoom({ rematchQuestionEndsAt: Date.now() + QUESTION_LASTS_MS });
  await expect(page.getByRole("button", { name: "Decline" })).toBeInViewport({ ratio: 1 });
  await checkAccountScreen(page, testInfo, "four-winners-rematch-asked");
});
