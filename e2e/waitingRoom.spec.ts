import { expect } from "@playwright/test";
import { createRoom } from "./createRoom";
import { joinRoom } from "./joinRoom";
import { playerOn } from "./playerOn";
import { restartRoomOf } from "./restartRoomOf";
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
  await expect(page.getByText("Waiting for players to join.")).toBeVisible();
});
