import { expect, type Page, type WebSocket } from "@playwright/test";
import { acceptMatch } from "./acceptMatch";
import { createRoom } from "./createRoom";
import { endTurn } from "./endTurn";
import { endTurnLosingAUnitIfAsked } from "./endTurnLosingAUnitIfAsked";
import { expectNoLeaks } from "./expectNoLeaks";
import { joinRoom } from "./joinRoom";
import { messagesIn } from "./messagesIn";
import { nextRoomSocket } from "./nextRoomSocket";
import type { Player } from "./Player";
import { playerOn } from "./playerOn";
import { scoutAndMove } from "./scoutAndMove";
import { sendChat } from "./sendChat";
import { test } from "./test";
import { tribeNamesOn } from "./tribeNamesOn";
import { WorkerTraffic } from "./WorkerTraffic";

const TEST_TIME_MS = 180_000;
const SMALLEST_SCREEN = { width: 1280, height: 720 };
const MUTED_TEXT = "Nobody muted me yet";
const WIDEST_NAME_START = "W".repeat(13);
const HEARD_TEXT = "Good luck, all";

type WatchedPlayer = Player & {
  readonly traffic: WorkerTraffic;
  readonly roomSocket: Promise<WebSocket>;
};

function watched(page: Page, name: string): WatchedPlayer {
  return {
    ...playerOn(page, name),
    traffic: new WorkerTraffic(page),
    roomSocket: nextRoomSocket(page),
  };
}

async function openChat(page: Page): Promise<void> {
  await page.getByRole("button", { name: /^Chat/u }).click();
  await expect(page.getByRole("region", { name: "Chat" })).toBeVisible();
}

test("four players fill a room, chat and play, one of them on in a second tab", async ({
  page,
  browser,
  baseURL,
  request,
}) => {
  test.setTimeout(TEST_TIME_MS);
  async function newWindow(): Promise<Page> {
    const context = await browser.newContext({ viewport: SMALLEST_SCREEN, baseURL: baseURL ?? "" });
    return context.newPage();
  }
  const ann = watched(page, "Ann");
  const bob = watched(await newWindow(), "Bob");
  const cat = watched(await newWindow(), "Cat");
  const dan = watched(await newWindow(), WIDEST_NAME_START);
  const players = [ann, bob, cat, dan] as const;

  const code = await createRoom(ann, { size: 4 });
  for (const player of [bob, cat, dan]) {
    await joinRoom(player, code);
    await expect(player.page.getByRole("heading", { name: "Waiting room" })).toBeVisible();
  }
  await acceptMatch(players);
  const names = await tribeNamesOn(ann.page);
  const inOrder = names.flatMap((name) => players.filter(({ username }) => username === name));
  const [first, second, third, fourth] = inOrder;
  if (first === undefined || second === undefined || third === undefined || fourth === undefined) {
    throw new Error("the tribes panel does not name the four players");
  }

  await test.step("the longest name stays inside its card", async () => {
    const nameLink = ann.page
      .getByRole("list", { name: "Tribes" })
      .getByRole("link", { name: dan.username });
    expect(await nameLink.evaluate((name) => name.scrollWidth <= name.clientWidth)).toBe(true);
  });

  await test.step("a muted player is read by the others only", async () => {
    await openChat(first.page);
    await first.page.getByRole("button", { name: `Mute ${second.username}` }).click();
    await expect(
      first.page.getByRole("button", { name: `Unmute ${second.username}` }),
    ).toBeVisible();
    await openChat(second.page);
    await sendChat(second.page, MUTED_TEXT);
    await openChat(third.page);
    await expect(messagesIn(third.page)).toContainText([MUTED_TEXT]);
    await sendChat(third.page, HEARD_TEXT);
    await expect(messagesIn(first.page)).toContainText([HEARD_TEXT]);
    await expect(messagesIn(first.page)).toHaveCount(1);
    expect(first.traffic.roomMessages().join()).not.toContain(MUTED_TEXT);
  });

  await test.step("the players take their turns of the first round", async () => {
    await scoutAndMove(first.page, { request, code, players: 4 });
    await endTurn(first, second);
    await endTurn(second, third);
    await endTurn(third, fourth);
    await endTurn(fourth, first);
    for (const player of players) {
      await expect(player.page.getByRole("heading", { name: "Round 2" })).toBeVisible();
    }
  });

  const secondTab = await test.step("the first player goes on in a second tab", async () => {
    const tab = await first.page.context().newPage();
    const inTab: WatchedPlayer = {
      page: tab,
      username: first.username,
      traffic: new WorkerTraffic(tab),
      roomSocket: nextRoomSocket(tab),
    };
    const roomClosed = (await first.roomSocket).waitForEvent("close");
    await tab.goto("/");
    await expect(tab.getByRole("heading", { name: "Round 2" })).toBeVisible();
    await roomClosed;
    await expect(
      first.page.getByRole("heading", { name: "This room was opened somewhere else." }),
    ).toBeVisible();
    await openChat(tab);
    await expect(messagesIn(tab)).toContainText([HEARD_TEXT]);
    await expect(messagesIn(tab)).toHaveCount(1);
    await endTurnLosingAUnitIfAsked(inTab, second);
    return inTab;
  });

  await expectNoLeaks([first, second, third, fourth], code, request);
  await expectNoLeaks([secondTab, second, third, fourth], code, request);
});
