import { expect } from "@playwright/test";
import { checkAccountScreen } from "./checkAccountScreen";
import { createRoom } from "./createRoom";
import { hasVerticalScrolling } from "./hasVerticalScrolling";
import { joinRoom } from "./joinRoom";
import { playerOn } from "./playerOn";
import { restartRoomOf } from "./restartRoomOf";
import { ROOM_CONNECTION } from "./ROOM_CONNECTION";
import { secondWindow } from "./secondWindow";
import { test } from "./test";

const TEST_TIME_MS = 90_000;
const LONGER_THAN_10_SECONDS_AWAY_MS = 12_000;
const START_QUESTION_ENDS_WITHIN_MS = 30_000;

test("a waiting player keeps the place through a refresh and a restart until a start is not accepted", async ({
  page,
  browser,
  baseURL,
  request,
}) => {
  test.setTimeout(TEST_TIME_MS);
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  const code = await createRoom(ann);
  await page.reload();
  await expect(page.getByRole("definition")).toHaveText(code);
  await restartRoomOf(code, [page], request);
  await page.waitForTimeout(LONGER_THAN_10_SECONDS_AWAY_MS);
  await expect(page.getByRole("heading", { name: "Players (1 of 2)" })).toBeVisible();

  await joinRoom(bob, code);
  await expect(page.getByRole("list", { name: "Players" })).toContainText(bob.username);
  await page.getByRole("button", { name: "Accept" }).click();
  await expect(bob.page.getByRole("list", { name: "Players" })).toContainText("Accepted");

  await expect(bob.page.getByRole("heading", { name: "Lobby" })).toBeVisible({
    timeout: START_QUESTION_ENDS_WITHIN_MS,
  });
  await expect(bob.page.getByRole("alert")).toContainText("You did not accept the start in time");
  await expect(page.getByRole("heading", { name: "Players (1 of 2)" })).toBeVisible();
  await expect(page.getByText("Waiting for 1 more player.")).toBeVisible();
});

test("the owner changes the size, the start is asked, and who declines is told when to come back", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(TEST_TIME_MS);
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  const code = await createRoom(ann, { size: 4 });
  await joinRoom(bob, code);
  await expect(page.getByRole("heading", { name: "Players (2 of 4)" })).toBeVisible();
  expect(await hasVerticalScrolling(page)).toBe(false);
  await checkAccountScreen(page, testInfo, "waiting-room-of-the-owner");
  await expect(bob.page.getByRole("group", { name: "Room size" })).toHaveCount(0);

  await page.getByRole("button", { name: "2 players" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("timer")).toHaveText(/^(1\d|20) seconds left$/u);
  await checkAccountScreen(bob.page, testInfo, "start-question");
  await page.getByRole("button", { name: "Accept" }).click();
  await expect(page.getByText("You have accepted.")).toBeVisible();
  expect(await hasVerticalScrolling(page)).toBe(false);
  await checkAccountScreen(page, testInfo, "start-question-accepted");

  await bob.page.getByRole("button", { name: "Decline" }).click();
  await expect(bob.page.getByRole("alert")).toContainText("again with its code after 2 minutes");
  await checkAccountScreen(bob.page, testInfo, "lobby-after-declining");
  await expect(page.getByText("Waiting for 1 more player.")).toBeVisible();
  await page.getByRole("button", { name: "Leave room" }).click();
  await expect(page.getByRole("heading", { name: "Lobby" })).toBeVisible();
});

test("a waiting player is told on a panel of its own that the connection was lost", async ({
  page,
}, testInfo) => {
  await createRoom(playerOn(page, "Ann"));
  await page.routeWebSocket(ROOM_CONNECTION, (socket) => {
    void socket.close();
  });
  await page.reload();
  await expect(page.getByRole("status")).toHaveText("The connection was lost. Reconnecting.");
  await checkAccountScreen(page, testInfo, "waiting-room-reconnecting");
});
