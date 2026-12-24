import { expect, type Locator, type Page } from "@playwright/test";
import type { ChatMessageView } from "../src/shared/ChatMessageView";
import { acceptMatch } from "./acceptMatch";
import { checkAccountScreen } from "./checkAccountScreen";
import { createRoom } from "./createRoom";
import { hasVerticalScrolling } from "./hasVerticalScrolling";
import { joinRoom } from "./joinRoom";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { sendChat } from "./sendChat";
import { showMadeUpChat } from "./showMadeUpChat";
import { startMatch } from "./startMatch";
import { test } from "./test";

const TEST_TIME_MS = 90_000;
const MESSAGE_COUNT = 400;
const LONGEST_WORD = "m".repeat(200);
const MIDNIGHT = Date.UTC(2026, 0, 1);

function messagesIn(page: Page): Locator {
  return page.getByRole("complementary", { name: "Chat messages" }).getByRole("listitem");
}

function manyMessages(username: string): ReadonlyArray<ChatMessageView> {
  return Array.from({ length: MESSAGE_COUNT }, (unused, index) => ({
    id: index + 1,
    from: 1 + (index % 2),
    username,
    text: `Message ${String(index + 1)}`,
    sentAt: MIDNIGHT + index * 60_000,
  }));
}

async function expectApart(one: Locator, others: ReadonlyArray<Locator>): Promise<void> {
  const box = await one.boundingBox();
  for (const other of others) {
    const otherBox = await other.boundingBox();
    if (box === null || otherBox === null) {
      throw new Error("a part of the game screen is not shown");
    }
    const isApart =
      box.x + box.width <= otherBox.x ||
      otherBox.x + otherBox.width <= box.x ||
      box.y + box.height <= otherBox.y ||
      otherBox.y + otherBox.height <= box.y;
    expect(isApart).toBe(true);
  }
}

test("players chat in the waiting room and go on in the match, where a closed chat counts", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(TEST_TIME_MS);
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await joinRoom(bob, await createRoom(ann));
  await expect(page.getByRole("button", { name: `Mute ${bob.username}` })).toBeVisible();
  await sendChat(page, LONGEST_WORD);
  await expect(messagesIn(bob.page)).toHaveText([new RegExp(`${ann.username}.*${LONGEST_WORD}`)]);
  await sendChat(page, "Too soon");
  await expect(page.getByRole("alert")).toHaveText("You can send 1 message every 2 seconds.");
  await sendChat(bob.page, `${LONGEST_WORD}m`);
  await expect(bob.page.getByRole("alert")).toContainText("That message is too long.");
  expect(await hasVerticalScrolling(page)).toBe(false);
  await checkAccountScreen(bob.page, testInfo, "chat-in-the-waiting-room");
  await expect(page.getByText("You can send it now.")).toBeVisible();
  await page.getByRole("button", { name: "Send" }).click();
  await expect(messagesIn(bob.page).last()).toContainText("Too soon");

  await acceptMatch([ann, bob]);
  await expect(page.getByRole("button", { name: "Chat", exact: true })).toBeVisible();
  await bob.page.getByRole("button", { name: "Chat", exact: true }).click();
  await sendChat(bob.page, "Good luck");
  await page.getByRole("button", { name: "Chat 1 unread" }).click();
  await expect(messagesIn(page).last()).toContainText("Good luck");
  await expectApart(page.getByRole("region", { name: "Chat" }), [
    page.getByRole("region", { name: "Tribes" }),
    page.getByRole("complementary", { name: "Tribes and actions" }),
    page.getByRole("region", { name: "Selected unit and turn" }),
    page.getByRole("group", { name: "Map view" }),
  ]);
  await page.getByRole("button", { name: `Mute ${bob.username}` }).click();
  await expect(messagesIn(page)).toHaveCount(2);
  await checkAccountScreen(page, testInfo, "chat-in-the-match");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Chat", exact: true })).toBeFocused();
});

test("a chat of hundreds of messages opens at the newest and scrolls by keyboard", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(TEST_TIME_MS);
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await startMatch(ann, bob);
  await showMadeUpChat(page, manyMessages(bob.username));
  await page.getByRole("button", { name: /^Chat/u }).click();
  const newest = page.getByText(`Message ${String(MESSAGE_COUNT)}`);
  await expect(newest).toBeInViewport({ ratio: 1 });
  await checkAccountScreen(page, testInfo, "chat-of-hundreds-of-messages");
  await page.getByRole("complementary", { name: "Chat messages" }).focus();
  await page.keyboard.press("Home");
  await expect(page.getByText("Message 1", { exact: true })).toBeInViewport();
  await page.getByRole("button", { name: "Newest messages" }).click();
  await expect(newest).toBeInViewport({ ratio: 1 });
});
