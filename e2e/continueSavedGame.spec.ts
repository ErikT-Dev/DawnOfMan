import { expect, type Locator, type Page } from "@playwright/test";
import { clockText } from "../src/client/clockText";
import type { PlayerView } from "../src/shared/PlayerView";
import { acceptMatch } from "./acceptMatch";
import { callCloseVote } from "./callCloseVote";
import { closedAtIn } from "./closedAtIn";
import { closeVoteOn } from "./closeVoteOn";
import { endOfMatchOn } from "./endOfMatchOn";
import { endTurn } from "./endTurn";
import { endTurnLosingAUnitIfAsked } from "./endTurnLosingAUnitIfAsked";
import { expectNoLeaks } from "./expectNoLeaks";
import { freshWindow } from "./freshWindow";
import { latestViewIn } from "./latestViewIn";
import { leaveMatch } from "./leaveMatch";
import { ownUnitOn } from "./ownUnitOn";
import { scoutAndMove } from "./scoutAndMove";
import { startMatchOfThree } from "./startMatchOfThree";
import { steadyMapPicture } from "./steadyMapPicture";
import { test } from "./test";
import { turnEndsIn } from "./turnEndsIn";
import type { WatchedPlayer } from "./WatchedPlayer";
import { WorkerTraffic } from "./WorkerTraffic";

const TEST_TIME_MS = 180_000;
const FIRST_ROUND_FREE_TIME_MS = 165_000;
const VOTED_TO_CLOSE = "The players voted to close the match";

type Moment = { readonly view: PlayerView; readonly at: number };

function savedGamesOn(page: Page): Locator {
  return page.getByRole("region", { name: "Saved games" });
}

function turnDeadlineIn({ clock }: PlayerView): number {
  if (clock?.kind !== "turn") {
    throw new Error("no turn clock runs");
  }
  return clock.deadline;
}

function timeLeftAt({ view, at }: Moment): number {
  return turnDeadlineIn(view) - at;
}

async function expectVote(
  players: ReadonlyArray<WatchedPlayer>,
  caller: WatchedPlayer,
  count: string,
): Promise<void> {
  for (const player of players) {
    const calledBy = player === caller ? "You" : caller.username;
    await expect(closeVoteOn(player.page)).toContainText(`${calledBy} called a vote`);
    await expect(closeVoteOn(player.page)).toContainText(count);
  }
}

async function expectWaiting(
  page: Page,
  waiting: ReadonlyArray<WatchedPlayer>,
  missing: ReadonlyArray<WatchedPlayer>,
): Promise<void> {
  const games = savedGamesOn(page);
  await expect(games).toContainText("Waiting for you");
  for (const { username } of waiting) {
    await expect(games).toContainText(`${username} (waiting)`);
  }
  for (const { username } of missing) {
    await expect(games).toContainText(username);
    await expect(games).not.toContainText(`${username} (waiting)`);
  }
}

test("a match closed by vote goes on in fresh windows from the same turn and clock", async ({
  page,
  browser,
  baseURL,
  request,
}) => {
  test.setTimeout(TEST_TIME_MS);
  const { code, inOrder } = await startMatchOfThree({ browser, page, baseURL });
  const [first, second, third] = inOrder;
  const { movedTo } = await scoutAndMove(first.page, { request, code, players: 3 });

  const closing =
    await test.step("everyone sees the vote, and the last yes closes it", async () => {
      await callCloseVote(second.page);
      await expectVote(inOrder, second, "0 of 2 players asked said yes.");
      await closeVoteOn(first.page).getByRole("button", { name: "Yes, close it" }).click();
      await expectVote(inOrder, second, "1 of 2 players asked said yes.");
      const view = latestViewIn(first.traffic);
      await closeVoteOn(third.page).getByRole("button", { name: "Yes, close it" }).click();
      for (const { page: window } of inOrder) {
        await expect(window.getByRole("alert")).toContainText(VOTED_TO_CLOSE);
        await expect(savedGamesOn(window)).toContainText("Round 1");
      }
      await expect.poll(() => closedAtIn(first.traffic, code)).not.toBeNull();
      return { view, at: closedAtIn(first.traffic, code) ?? 0 };
    });

  const fresh = await test.step("fresh windows show who waits to go on", async () => {
    async function reopened(player: WatchedPlayer): Promise<WatchedPlayer> {
      const window = await freshWindow(browser, player);
      const traffic = new WorkerTraffic(window);
      await window.goto("/");
      await expect(savedGamesOn(window)).toContainText(`Room ${code}`);
      await expect(savedGamesOn(window)).not.toContainText("Waiting for you");
      return { page: window, username: player.username, traffic };
    }
    const players = [await reopened(first), await reopened(second), await reopened(third)] as const;
    const [one, two, three] = players;
    const continueMatch = { name: `Continue match ${code}` };
    await three.page.getByRole("button", continueMatch).click();
    await expectWaiting(one.page, [three], [one, two]);
    await expectWaiting(two.page, [three], [one, two]);
    await two.page.getByRole("button", continueMatch).click();
    await expectWaiting(one.page, [two, three], [one]);
    await one.page.getByRole("button", continueMatch).click();
    return players;
  });

  await test.step("everyone accepts, and the same turn goes on with its clock", async () => {
    const [one, two, three] = fresh;
    await two.page.getByRole("button", { name: "Accept" }).click();
    await expect(one.page.getByRole("list", { name: /^Players \(/u })).toContainText(
      `${two.username}Accepted`,
    );
    const askedAt = Date.now();
    await acceptMatch([three, one]);
    const seenAt = Date.now();
    await expect(one.page.getByText("Your turn", { exact: true })).toBeVisible();
    await expect(two.page.getByText(`${one.username}'s turn`)).toBeVisible();
    await expect(ownUnitOn(one.page, movedTo)).toBeVisible();

    const view = latestViewIn(one.traffic);
    const timeLeft = timeLeftAt(closing) + FIRST_ROUND_FREE_TIME_MS;
    expect(timeLeftAt({ view, at: askedAt })).toBeGreaterThanOrEqual(timeLeft);
    expect(timeLeftAt({ view, at: seenAt })).toBeLessThanOrEqual(timeLeft);
    expect(view.tribes).toEqual(closing.view.tribes);
    expect(view.hexes).toEqual(closing.view.hexes);
    for (const { page: window } of fresh) {
      await steadyMapPicture(window);
    }
    await expect
      .poll(async () => {
        const { shown, readAt } = await turnEndsIn(one.page).evaluate((time) => ({
          shown: time.textContent,
          readAt: Date.now(),
        }));
        return [readAt, readAt - 1000].some((at) => clockText(timeLeftAt({ view, at })) === shown);
      })
      .toBe(true);
    await endTurn(one, two);
    await expect(three.page.getByText(`${two.username}'s turn`)).toBeVisible();
  });

  const [one, two, three] = fresh;
  await expectNoLeaks(fresh, code, request);
  await expectNoLeaks(
    [
      { page: one.page, traffic: first.traffic },
      { page: two.page, traffic: second.traffic },
      { page: three.page, traffic: third.traffic },
    ],
    code,
    request,
  );
});

test("the others play on without a player who leaves, until the last one wins", async ({
  page,
  browser,
  baseURL,
  request,
}) => {
  test.setTimeout(TEST_TIME_MS);
  const { code, inOrder } = await startMatchOfThree({ browser, page, baseURL });
  const [first, second, third] = inOrder;
  await endTurn(first, second);

  await leaveMatch(second.page);
  const farewell = second.page.getByRole("region", { name: "You left the match" });
  await expect(farewell.getByRole("button", { name: "Back to lobby" })).toBeVisible();
  await expect(third.page.getByText("Your turn", { exact: true })).toBeVisible();
  for (const { page: window } of inOrder) {
    const tribe = window
      .getByRole("list", { name: "Tribes" })
      .getByRole("listitem")
      .filter({ hasText: second.username });
    await expect(tribe.getByText("Left", { exact: true })).toBeVisible();
  }

  await scoutAndMove(third.page, { request, code, players: 3 });
  await endTurn(third, first);
  await expect(first.page.getByRole("heading", { name: "Round 2", exact: true })).toBeVisible();
  await endTurnLosingAUnitIfAsked(first, third);
  await expect(second.page.getByText(`${third.username}'s turn`)).toBeVisible();

  await leaveMatch(third.page);
  await expect(endOfMatchOn(first.page)).toContainText("every other player left the match.");
  for (const { page: window } of [second, third]) {
    await expect(endOfMatchOn(window)).toContainText(`The winner is ${first.username}`);
  }
  await expectNoLeaks(inOrder, code, request);
});
