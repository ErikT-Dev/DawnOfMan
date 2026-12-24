import { expect, type APIRequestContext, type Page } from "@playwright/test";
import { acceptMatch } from "./acceptMatch";
import { createRoom } from "./createRoom";
import { endLastTurn } from "./endLastTurn";
import { endOfMatchOn } from "./endOfMatchOn";
import { endTurn } from "./endTurn";
import { expectMatchStarted } from "./expectMatchStarted";
import { expectNothingHidden } from "./expectNothingHidden";
import { inTurnOrder } from "./inTurnOrder";
import { joinRoom } from "./joinRoom";
import { noteOwnNames } from "./noteOwnNames";
import type { Player } from "./Player";
import { playerOn } from "./playerOn";
import { playToLastTurn } from "./playToLastTurn";
import { readRoomState } from "./readRoomState";
import { secondWindow } from "./secondWindow";
import { sessionTokenOf } from "./sessionTokenOf";
import { test } from "./test";
import { tribeNamesOn } from "./tribeNamesOn";
import { WorkerTraffic } from "./WorkerTraffic";

const TEST_TIME_MS = 240_000;

type Pair = readonly [Player, Player];

async function expectSameNames([ann, bob]: Pair): Promise<ReadonlyArray<string>> {
  const [annSees, bobSees] = await Promise.all([tribeNamesOn(ann.page), tribeNamesOn(bob.page)]);
  expect([...annSees].sort()).toEqual([ann.username, bob.username].sort());
  expect(bobSees).toEqual(annSees);
  return annSees;
}

async function playToTheEnd(
  pair: Pair,
  code: string,
  request: APIRequestContext,
): Promise<ReadonlyArray<string>> {
  const last = await playToLastTurn(pair, code, request);
  await endLastTurn(last.page);
  const names = await expectSameNames(pair);
  const { state } = await readRoomState(request, code, pair.length);
  const winners = (state.winners ?? []).map((seat) => names[seat - 1] ?? "");
  expect(winners).not.toHaveLength(0);
  for (const { page } of pair) {
    for (const winner of winners) {
      await expect(endOfMatchOn(page).getByText(/^The winners? /u)).toContainText(winner);
    }
  }
  return winners;
}

async function leaveRoom(page: Page): Promise<void> {
  await page.getByRole("button", { name: "Leave room" }).click();
  await expect(page.getByRole("heading", { name: "Lobby" })).toBeVisible();
}

test("a match played to its end is played again by the same players, who then leave", async ({
  page,
  browser,
  baseURL,
  request,
}) => {
  test.setTimeout(TEST_TIME_MS);
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  const pair: Pair = [ann, bob];
  const traffic = pair.map((player) => new WorkerTraffic(player.page));
  const code = await createRoom(ann);
  await joinRoom(bob, code);
  await acceptMatch(pair);
  await test.step("the first match is played to its end", async () => {
    await playToTheEnd(pair, code, request);
  });

  await test.step("everyone accepts the rematch and it starts with the right names", async () => {
    const ownNames = await Promise.all(pair.map(async (player) => noteOwnNames(player.page)));
    await page.getByRole("button", { name: "Ask for a rematch" }).click();
    await expect(endOfMatchOn(bob.page).getByRole("timer")).toBeVisible();
    for (const player of pair) {
      await player.page.getByRole("button", { name: "Accept" }).click();
    }
    await expectMatchStarted(pair.map((player) => player.page));
    await expectSameNames(pair);
    const [first, second] = await inTurnOrder(ann, bob);
    await expect(second.page.getByText(`${first.username}'s turn`)).toBeVisible();
    await endTurn(first, second);
    for (const [index, { username }] of pair.entries()) {
      expect(await ownNames[index]?.()).toEqual([username]);
    }
  });

  await test.step("the rematch is played to its end and both players leave", async () => {
    await playToTheEnd(pair, code, request);
    await leaveRoom(page);
    const roomPlayers = bob.page.getByRole("list", { name: "Players in the room" });
    await expect(roomPlayers).toContainText(`${ann.username}Left the room`);
    await expect(bob.page.getByRole("button", { name: "Ask for a rematch" })).toBeDisabled();
    await leaveRoom(bob.page);
  });

  const tokens = await Promise.all(pair.map(async (player) => sessionTokenOf(player.page)));
  for (const [index, received] of traffic.entries()) {
    expectNothingHidden(
      await received.receivedMessages(),
      tokens.filter((token, tokenIndex) => tokenIndex !== index),
    );
  }
});
