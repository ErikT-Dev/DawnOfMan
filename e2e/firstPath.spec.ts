import { expect, type Page, type TestInfo } from "@playwright/test";
import { SHORT_REASON_TEXTS } from "../src/client/SHORT_REASON_TEXTS";
import { readBudgetLimits } from "../tools/harness/readBudgetLimits.ts";
import { areFaceUp } from "./areFaceUp";
import { checkScreen } from "./checkScreen";
import { expectMatchStarted } from "./expectMatchStarted";
import { expectNoLeaks } from "./expectNoLeaks";
import type { ListedUnit } from "./ListedUnit";
import { mapViewButtons } from "./mapViewButtons";
import { moveIfPossible } from "./moveIfPossible";
import { onlineStatusOf } from "./onlineStatusOf";
import { ownUnitOn } from "./ownUnitOn";
import { restartRoomOf } from "./restartRoomOf";
import { scoutAndMove } from "./scoutAndMove";
import { screenshot } from "./screenshot";
import { secondWindow } from "./secondWindow";
import { selectInList } from "./selectInList";
import { showWholeFog } from "./showWholeFog";
import { test } from "./test";
import { tilesToChoose } from "./tilesToChoose";
import { visitRequests } from "./visitRequests";
import { waitingRequestsPerMinute } from "./waitingRequestsPerMinute";
import { WorkerTraffic } from "./WorkerTraffic";

const FRIEND_JOINS_AFTER_MS = 15_000;
const STEPS_TO_READABLE_LABELS = 3;

type Player = {
  readonly page: Page;
  readonly traffic: WorkerTraffic;
  readonly username: string;
};

type MatchStart = {
  readonly first: Player;
  readonly second: Player;
  readonly code: string;
  readonly joinedAt: number;
  readonly openedAt: number;
};

function newUsername(name: string): string {
  return `${name}-${Math.random().toString(36).slice(2, 8)}`;
}

function playerOn(page: Page, name: string): Player {
  return { page, traffic: new WorkerTraffic(page), username: newUsername(name) };
}

async function seeNoMoveLeftAndTrainingGreyedOut(page: Page, unit: ListedUnit): Promise<void> {
  await selectInList(ownUnitOn(page, unit));
  const train = page.getByRole("button", { name: "Train the unit" });
  await expect(train).toHaveAttribute("aria-disabled", "true");
  await expect(tilesToChoose(page)).toHaveCount(0);
  await train.hover();
  await expect(page.getByRole("tooltip")).toHaveText(SHORT_REASON_TEXTS.not_unlocked);
  await expect(ownUnitOn(page, unit)).toBeVisible();
}

async function startMatch(first: Player, second: Player, testInfo: TestInfo): Promise<MatchStart> {
  await first.page.goto("/");
  await expect(first.page.getByRole("heading", { name: "Lobby" })).toBeVisible();
  await checkScreen(first.page, testInfo, "lobby");
  await first.page.getByRole("textbox", { name: "Username" }).fill(first.username);
  await first.page.getByRole("button", { name: "Create room" }).click();
  const code = (await first.page.getByRole("definition").innerText()).trim();
  await checkScreen(first.page, testInfo, "waiting-room");
  await first.page.waitForTimeout(FRIEND_JOINS_AFTER_MS);
  await second.page.goto("/");
  await second.page.getByRole("textbox", { name: "Username" }).fill(second.username);
  await second.page.getByRole("textbox", { name: "Room code" }).fill(code);
  const joinedAt = Date.now();
  await second.page.getByRole("button", { name: "Join room" }).click();
  for (const { page } of [first, second]) {
    await page.getByRole("button", { name: "Accept" }).click();
  }
  await expectMatchStarted([first.page, second.page]);
  return { first, second, code, joinedAt, openedAt: Date.now() };
}

async function inTurnOrder(start: MatchStart): Promise<readonly [Player, Player]> {
  const isFirstToPlay = await start.first.page.getByText("Your turn", { exact: true }).isVisible();
  return isFirstToPlay ? [start.first, start.second] : [start.second, start.first];
}

async function zoomInOn(page: Page): Promise<void> {
  const zoomIn = mapViewButtons(page).getByRole("button", { name: "Zoom in" });
  for (let step = 0; step < STEPS_TO_READABLE_LABELS; step += 1) {
    await zoomIn.click();
  }
}

async function endTurn(player: Player, next: Player): Promise<void> {
  await player.page.getByRole("button", { name: "End turn" }).click();
  await expect(next.page.getByText("Your turn", { exact: true })).toBeVisible();
  await expect(player.page.getByText(`${next.username}'s turn`)).toBeVisible();
}

function checkBudgets(start: MatchStart, testInfo: TestInfo): void {
  const limits = readBudgetLimits();
  const visits = [start.first, start.second].map(
    ({ traffic }) => visitRequests(traffic.requests(), start.openedAt).length,
  );
  const waiting = waitingRequestsPerMinute(start.first.traffic.requests(), start.joinedAt);
  testInfo.annotations.push(
    { type: "worker-requests-per-visit", description: visits.join(", ") },
    { type: "waiting-room-requests-per-minute", description: waiting.toFixed(1) },
  );
  for (const visit of visits) {
    expect(visit).toBeLessThanOrEqual(limits["worker-requests-per-visit"] ?? 0);
  }
  expect(waiting).toBeLessThanOrEqual(limits["waiting-room-requests-per-minute"] ?? 0);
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
  for (const { username } of [ann, bob]) {
    await expect.poll(() => onlineStatusOf(username, ann.traffic)).toBe("in_a_match");
  }
  const [firstToPlay, secondToPlay] = await inTurnOrder(start);
  const match = { request, code: start.code, players: 2 } as const;

  const movedTo =
    await test.step("the first player scouts, moves onto a turned-up hex, has no move left and sees a training rejected", async () => {
      const scouted = await scoutAndMove(firstToPlay.page, match);
      await seeNoMoveLeftAndTrainingGreyedOut(firstToPlay.page, scouted.movedTo);
      await expect.poll(() => areFaceUp(secondToPlay.traffic, scouted.turnedUp)).toBe(true);
      await screenshot(secondToPlay.page, testInfo, "game-other-player");
      return scouted.movedTo;
    });
  await test.step("the room restarts and the first player ends the turn", async () => {
    await restartRoomOf(start.code, [ann.page, bob.page], request);
    await expect(ownUnitOn(firstToPlay.page, movedTo)).toBeVisible();
    await endTurn(firstToPlay, secondToPlay);
  });
  await test.step("the second player refreshes, zooms out and in, scouts, moves and ends the round", async () => {
    await secondToPlay.page.reload();
    await expect(secondToPlay.page.getByRole("heading", { name: "Round 1" })).toBeVisible();
    await expect(secondToPlay.page.getByText("Your turn", { exact: true })).toBeVisible();
    await showWholeFog(secondToPlay.page);
    await zoomInOn(secondToPlay.page);
    const scouted = await scoutAndMove(secondToPlay.page, match);
    await expect.poll(() => areFaceUp(firstToPlay.traffic, scouted.turnedUp)).toBe(true);
    await endTurn(secondToPlay, firstToPlay);
    await expect(firstToPlay.page.getByRole("heading", { name: "Round 2" })).toBeVisible();
  });
  await checkScreen(firstToPlay.page, testInfo, "game");
  await test.step("the first player moves a unit to a glowing tile", async () => {
    await moveIfPossible(firstToPlay);
  });

  await expectNoLeaks([ann, bob], start.code, request);
});
