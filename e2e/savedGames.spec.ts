import { expect, type Page } from "@playwright/test";
import { acceptMatch } from "./acceptMatch";
import { callCloseVote } from "./callCloseVote";
import { checkAccountScreen } from "./checkAccountScreen";
import { chooseUsername } from "./chooseUsername";
import { createRoom } from "./createRoom";
import { joinRoom } from "./joinRoom";
import { MADE_UP_SAVED_GAMES } from "./MADE_UP_SAVED_GAMES";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { showSavedGames } from "./showSavedGames";
import { test } from "./test";

const TEST_TIME_MS = 90_000;

async function joinARoomThatIsNotThere(page: Page): Promise<void> {
  await page.getByRole("textbox", { name: "Room code" }).fill("ZZZZZZ");
  await page.getByRole("button", { name: "Join room" }).click();
  await expect(page.getByRole("alert")).toHaveText("No room has that code.");
  await expect(page.getByRole("alert")).toBeInViewport({ ratio: 1 });
}

test("three saved games with the longest names fit the lobby and are left by keyboard", async ({
  page,
}, testInfo) => {
  await showSavedGames(page, MADE_UP_SAVED_GAMES);
  await page.goto("/");
  await chooseUsername(playerOn(page, "Ann"));
  await joinARoomThatIsNotThere(page);
  await page.reload();
  const games = page.getByRole("region", { name: "Saved games" });
  await expect(games.getByRole("button", { name: /^Continue match/u })).toHaveCount(3);
  await checkAccountScreen(page, testInfo, "lobby-saved-games");

  const leave = games.getByRole("button", { name: "Leave match PQRSTV" });
  await leave.focus();
  await expect(leave).toBeInViewport();
  await page.keyboard.press("Enter");
  const question = page.getByRole("dialog", { name: "Leave this match?" });
  await expect(question.getByRole("button", { name: "Close" })).toBeFocused();
  await checkAccountScreen(page, testInfo, "leave-saved-game");
  await page.keyboard.press("Tab");
  await expect(question.getByRole("button", { name: "Leave for good" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(question).toHaveCount(0);
  await expect(leave).toBeFocused();
  await joinARoomThatIsNotThere(page);
});

test("a closed match is a saved game that waits in its room for the other player", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(TEST_TIME_MS);
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  const code = await createRoom(ann);
  await joinRoom(bob, code);
  await acceptMatch([ann, bob]);
  await bob.page.close();
  await expect(page.getByText("Away", { exact: true })).toBeVisible();
  await callCloseVote(page);

  await expect(page.getByRole("alert")).toContainText(
    `You closed the match in room ${code}: no other player was connected. It is kept as a saved game.`,
  );
  await checkAccountScreen(page, testInfo, "lobby-after-closing");
  await page.getByRole("button", { name: `Continue match ${code}` }).click();
  await expect(page.getByRole("heading", { name: "Players (1 of 2)" })).toBeVisible();
  await expect(page.getByRole("list", { name: "Players" })).toContainText(
    `${bob.username}Not here yet`,
  );
  await checkAccountScreen(page, testInfo, "waiting-room-of-a-saved-game");
  await page.getByRole("button", { name: "Leave room" }).click();
  await expect(page.getByRole("button", { name: `Continue match ${code}` })).toBeVisible();
});
