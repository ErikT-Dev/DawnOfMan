import { AxeBuilder } from "@axe-core/playwright";
import {
  expect,
  type APIRequestContext,
  type Browser,
  type Page,
  type TestInfo,
} from "@playwright/test";
import { REASON_TEXTS } from "../src/client/REASON_TEXTS";
import { readBudgetLimits } from "../tools/harness/readBudgetLimits.ts";
import { areFaceUp } from "./areFaceUp";
import { expectNoHiddenGameInformation } from "./expectNoHiddenGameInformation";
import { expectNothingHidden } from "./expectNothingHidden";
import { readRoomState } from "./readRoomState";
import { readSiteSecret } from "./readSiteSecret";
import { refreshesPerMinute } from "./refreshesPerMinute";
import { scoutAndMove } from "./scoutAndMove";
import { test } from "./test";
import { visitRequests } from "./visitRequests";
import { WorkerTraffic } from "./WorkerTraffic";

const FRIEND_JOINS_AFTER_MS = 15_000;
const PLAYERS_IN_ROOM = 2;
const SESSION_TOKEN_KEY = "dawn-of-man.session-token";
const LANDS_NO_UNIT_ENTERS = /Sea|Mountain Belt/u;
const OCCUPIED = /Human$/u;

type Player = {
  readonly page: Page;
  readonly traffic: WorkerTraffic;
  readonly username: string;
};

type MatchStart = {
  readonly first: Player;
  readonly second: Player;
  readonly code: string;
  readonly createdAt: number;
  readonly joinedAt: number;
  readonly openedAt: number;
};

function newUsername(name: string): string {
  return `${name}-${Math.random().toString(36).slice(2, 8)}`;
}

function playerOn(page: Page, name: string): Player {
  return { page, traffic: new WorkerTraffic(page), username: newUsername(name) };
}

async function secondWindow(browser: Browser, first: Page, baseURL: string): Promise<Page> {
  const context = await browser.newContext({ viewport: first.viewportSize(), baseURL });
  return context.newPage();
}

async function expectAccessible(page: Page): Promise<void> {
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
}

async function screenshot(page: Page, testInfo: TestInfo, name: string): Promise<void> {
  await page.screenshot({ path: testInfo.snapshotPath(`${name}.png`) });
}

async function sessionToken(page: Page): Promise<string> {
  const token = await page.evaluate((key) => localStorage.getItem(key), SESSION_TOKEN_KEY);
  expect(token).not.toBeNull();
  return token ?? "";
}

async function enterNeighbour(page: Page): Promise<string> {
  const names = await page
    .getByRole("list", { name: "Move to" })
    .getByRole("button")
    .allInnerTexts();
  const target = names.find((name) => !LANDS_NO_UNIT_ENTERS.test(name) && !OCCUPIED.test(name));
  expect(target).toBeDefined();
  await page.getByRole("button", { name: target ?? "", exact: true }).click();
  return target ?? "";
}

async function moveAgainAndSeeItRejected(page: Page, at: string): Promise<void> {
  await page.getByRole("button", { name: `Human on ${at}`, exact: true }).click();
  await enterNeighbour(page);
  await expect(page.getByRole("alert")).toHaveText(REASON_TEXTS.no_move_left);
  await page.getByRole("button", { name: "Dismiss" }).click();
  await expect(page.getByRole("alert")).toHaveCount(0);
  await expect(page.getByRole("button", { name: `Human on ${at}`, exact: true })).toBeVisible();
}

async function startMatch(first: Player, second: Player, testInfo: TestInfo): Promise<MatchStart> {
  await first.page.goto("/");
  await expect(first.page.getByRole("heading", { name: "Lobby" })).toBeVisible();
  await expectAccessible(first.page);
  await screenshot(first.page, testInfo, "lobby");
  await first.page.getByRole("textbox", { name: "Username" }).fill(first.username);
  const createdAt = Date.now();
  await first.page.getByRole("button", { name: "Create room" }).click();
  const code = (await first.page.getByRole("definition").innerText()).trim();
  await expectAccessible(first.page);
  await screenshot(first.page, testInfo, "waiting-room");
  await first.page.waitForTimeout(FRIEND_JOINS_AFTER_MS);
  await second.page.goto("/");
  await second.page.getByRole("textbox", { name: "Username" }).fill(second.username);
  await second.page.getByRole("textbox", { name: "Room code" }).fill(code);
  const joinedAt = Date.now();
  await second.page.getByRole("button", { name: "Join room" }).click();
  for (const { page } of [first, second]) {
    await page.getByRole("button", { name: "Accept" }).click();
  }
  for (const { page } of [first, second]) {
    await expect(page.getByRole("heading", { name: "Round 1" })).toBeVisible();
  }
  return { first, second, code, createdAt, joinedAt, openedAt: Date.now() };
}

async function inTurnOrder(start: MatchStart): Promise<readonly [Player, Player]> {
  const isFirstToPlay = await start.first.page.getByText("Your turn").isVisible();
  return isFirstToPlay ? [start.first, start.second] : [start.second, start.first];
}

async function restartRoom(start: MatchStart, request: APIRequestContext): Promise<void> {
  const reconnections = [start.first, start.second].map(async ({ page }) =>
    page.waitForEvent("websocket"),
  );
  const response = await request.post(`/site/room-codes/${start.code}/restart`, {
    headers: { Authorization: `Bearer ${readSiteSecret()}` },
  });
  expect(response.status()).toBe(204);
  await Promise.all(reconnections);
}

async function endTurn(player: Player, next: Player): Promise<void> {
  await player.page.getByRole("button", { name: "End turn" }).click();
  await expect(next.page.getByText("Your turn")).toBeVisible();
  await expect(player.page.getByText(`${next.username}'s turn`)).toBeVisible();
}

function checkBudgets(start: MatchStart, testInfo: TestInfo): void {
  const limits = readBudgetLimits();
  const visits = [start.first, start.second].map(
    ({ traffic }) => visitRequests(traffic.requests(), start.openedAt).length,
  );
  const waiting = refreshesPerMinute(
    start.first.traffic.requests(),
    start.createdAt,
    start.joinedAt,
  );
  testInfo.annotations.push(
    { type: "worker-requests-per-visit", description: visits.join(", ") },
    { type: "waiting-room-requests-per-minute", description: waiting.toFixed(1) },
  );
  for (const visit of visits) {
    expect(visit).toBeLessThanOrEqual(limits["worker-requests-per-visit"] ?? 0);
  }
  expect(waiting).toBeLessThanOrEqual(limits["waiting-room-requests-per-minute"] ?? 0);
}

async function expectNoLeaks(start: MatchStart, request: APIRequestContext): Promise<void> {
  const players = [start.first, start.second];
  const { state, seed } = await readRoomState(request, start.code, PLAYERS_IN_ROOM);
  const tokens = await Promise.all(players.map(async ({ page }) => sessionToken(page)));
  for (const [index, { traffic }] of players.entries()) {
    const otherTokens = tokens.filter((token, tokenIndex) => tokenIndex !== index);
    expectNothingHidden(await traffic.receivedMessages(), otherTokens);
    expectNoHiddenGameInformation(traffic.roomMessages(), { state, seed, otherTokens });
  }
}

test("two players play the first path through refresh and room restart", async ({
  page,
  browser,
  baseURL,
  request,
}, testInfo) => {
  test.setTimeout(180_000);
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  const start = await startMatch(ann, bob, testInfo);
  checkBudgets(start, testInfo);
  const [firstToPlay, secondToPlay] = await inTurnOrder(start);

  const movedTo =
    await test.step("the first player scouts, moves onto a turned-up hex and a second move is rejected", async () => {
      const scouted = await scoutAndMove(firstToPlay.page);
      await moveAgainAndSeeItRejected(firstToPlay.page, scouted.movedTo);
      await expect.poll(() => areFaceUp(secondToPlay.traffic, scouted.turnedUp)).toBe(true);
      await screenshot(secondToPlay.page, testInfo, "game-other-player");
      return scouted.movedTo;
    });
  await test.step("the room restarts and the first player ends the turn", async () => {
    await restartRoom(start, request);
    await expect(
      firstToPlay.page.getByRole("button", { name: `Human on ${movedTo}` }),
    ).toBeVisible();
    await endTurn(firstToPlay, secondToPlay);
  });
  await test.step("the second player refreshes, scouts, moves and ends the round", async () => {
    await secondToPlay.page.reload();
    await expect(secondToPlay.page.getByRole("heading", { name: "Round 1" })).toBeVisible();
    await expect(secondToPlay.page.getByText("Your turn")).toBeVisible();
    const scouted = await scoutAndMove(secondToPlay.page);
    await expect.poll(() => areFaceUp(firstToPlay.traffic, scouted.turnedUp)).toBe(true);
    await endTurn(secondToPlay, firstToPlay);
    await expect(firstToPlay.page.getByRole("heading", { name: "Round 2" })).toBeVisible();
  });
  await expectAccessible(firstToPlay.page);
  await screenshot(firstToPlay.page, testInfo, "game");

  await expectNoLeaks(start, request);
});
