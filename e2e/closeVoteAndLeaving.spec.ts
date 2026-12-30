import { expect } from "@playwright/test";
import type { CloseVoteView } from "../src/shared/CloseVoteView";
import type { RoomPlayerView } from "../src/shared/RoomPlayerView";
import { accountIdFor } from "../src/shared/testing/accountIdFor";
import { callCloseVote } from "./callCloseVote";
import { changeMatchOn } from "./changeMatchOn";
import { checkAccountScreen } from "./checkAccountScreen";
import { closeVoteOn } from "./closeVoteOn";
import { endOfMatchOn } from "./endOfMatchOn";
import { openMenu } from "./openMenu";
import { partsWiderThanTheirPlace } from "./partsWiderThanTheirPlace";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { startMatch } from "./startMatch";
import { test } from "./test";
import { tribeEdgesOn } from "./tribeEdgesOn";
import { withFourTribes } from "./withFourTribes";

const TEST_TIME_MS = 120_000;
const VOTE_LASTS_MS = 60_000;
const ICON = { picture: "owl", color: "#ffffff", background: "#1a1a1a" } as const;
const PLAYERS: ReadonlyArray<RoomPlayerView> = [
  "Wwwwwwwwwwwwwwwwwwww",
  "Mmmmmmmmmmmmmmmmmmmm",
  "Cat",
  "Dan",
].map((username, place) => ({
  chatId: null,
  account: accountIdFor(username),
  username,
  icon: ICON,
  isYou: place === 0,
  isOwner: false,
  hasAccepted: false,
}));
const FOUR_PLAYERS = { players: PLAYERS, matchPlayers: PLAYERS };

function voteOf(change: Partial<CloseVoteView>): CloseVoteView {
  return {
    calledBy: "Mmmmmmmmmmmmmmmmmmmm",
    askedCount: 3,
    yesCount: 1,
    endsAt: Date.now() + VOTE_LASTS_MS,
    mustAnswer: true,
    ...change,
  };
}

test("players vote on closing the match, and leaving it makes the last one win", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(TEST_TIME_MS);
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await startMatch(ann, bob);

  await openMenu(page);
  expect(await partsWiderThanTheirPlace(page.getByRole("dialog"))).toEqual([]);
  await checkAccountScreen(page, testInfo, "game-menu");
  await page.getByRole("button", { name: "Close match" }).click();
  const annsVote = closeVoteOn(page);
  await expect(annsVote).toContainText("0 of 1 player asked said yes.");
  await checkAccountScreen(page, testInfo, "vote-as-caller");
  const bobsVote = closeVoteOn(bob.page);
  await expect(bobsVote).toContainText(`${ann.username} called a vote`);
  await bobsVote.getByRole("button", { name: "No, play on" }).click();
  await expect(annsVote).toHaveCount(0);
  await expect(bobsVote).toHaveCount(0);

  await callCloseVote(page);
  await expect(page.getByRole("alert")).toContainText("You have already called a vote");
  await checkAccountScreen(page, testInfo, "vote-refused");
  await page.getByRole("button", { name: "Dismiss" }).click();

  await openMenu(page);
  await page.getByRole("button", { name: "Leave match" }).click();
  await expect(page.getByRole("dialog", { name: "Leave this match?" })).toBeVisible();
  await checkAccountScreen(page, testInfo, "leave-question");
  await page.getByRole("button", { name: "Leave for good" }).click();
  await expect(endOfMatchOn(bob.page)).toContainText("every other player left the match.");
  await expect(endOfMatchOn(page)).toContainText(`The winner is ${bob.username}`);
  await expect(bob.page.getByRole("button", { name: "Leave room" })).toBeInViewport();
  await checkAccountScreen(bob.page, testInfo, "winner-by-leaving");
});

test("a vote and players who left are shown among four tribes", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(TEST_TIME_MS);
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await startMatch(playerOn(page, "Ann"), bob);
  const showRoom = await changeMatchOn(page, (view) => withFourTribes(view, [3]), {
    ...FOUR_PLAYERS,
    closeVote: voteOf({}),
  });
  const vote = closeVoteOn(page);
  await expect(vote.getByRole("button", { name: "No, play on" })).toBeInViewport({ ratio: 1 });
  expect(await vote.evaluate((card) => card.scrollWidth <= card.clientWidth)).toBe(true);
  await expect(page.getByRole("list", { name: "Tribes" }).getByText("Left")).toHaveCount(1);
  expect(await tribeEdgesOn(page)).toEqual(["soot", "gold", "free", "soot"]);
  await checkAccountScreen(page, testInfo, "vote-asked");
  await page.getByRole("button", { name: /^Discoveries/u }).click();
  const window = page.getByRole("dialog", { name: "Discoveries" });
  await expect(window.getByRole("button", { name: "No, play on" })).toBeInViewport({ ratio: 1 });
  await checkAccountScreen(page, testInfo, "vote-in-a-window");
  await window.getByRole("button", { name: "Close", exact: true }).click();
  showRoom({ closeVote: voteOf({ yesCount: 2, mustAnswer: false }) });
  await expect(vote.getByRole("button")).toHaveCount(0);
  await checkAccountScreen(page, testInfo, "vote-answered");

  await changeMatchOn(page, (view) => withFourTribes(view, [1, 3]), FOUR_PLAYERS);
  await expect(page.getByRole("button", { name: "Back to lobby" })).toBeInViewport({ ratio: 1 });
  await expect(page.getByRole("button", { name: "Close chat" })).toBeVisible();
  await checkAccountScreen(page, testInfo, "left-the-match");

  await changeMatchOn(page, (view) => ({ ...withFourTribes(view, [1, 2, 3, 4]), winners: [] }), {
    ...FOUR_PLAYERS,
    state: "ended",
  });
  await expect(endOfMatchOn(page)).toContainText("nobody won it");
  expect(await tribeEdgesOn(page)).toEqual(["free", "free", "free", "free"]);
  await checkAccountScreen(page, testInfo, "no-winner");
});
