import { expect } from "@playwright/test";
import { SITE_SECRET } from "../tools/harness/SITE_SECRET.ts";
import { checkAccountScreen } from "./checkAccountScreen";
import { closeGameWindow } from "./closeGameWindow";
import { createRoom } from "./createRoom";
import { playerOn } from "./playerOn";
import { test } from "./test";

const TEST_TIME_MS = 120_000;
const BOT_TURN_ENDS_WITHIN_MS = 30_000;

test("a test room needs the site's secret and its bot takes its turns", async ({
  page,
}, testInfo) => {
  test.setTimeout(TEST_TIME_MS);
  await createRoom(playerOn(page, "Ann"));
  await page.getByRole("button", { name: "Leave room" }).click();
  await expect(page.getByRole("heading", { name: "Lobby" })).toBeVisible();

  await page.goto("/test-room/");
  await page.getByLabel("The site's secret").fill("not-the-secret");
  await page.getByRole("button", { name: "Create test room" }).click();
  await expect(page.getByRole("alert")).toBeVisible();
  await checkAccountScreen(page, testInfo, "test-room-refused");
  await page.getByLabel("The site's secret").fill(SITE_SECRET);
  await page.getByRole("button", { name: "Create test room" }).click();

  const yourTurn = page.getByText("Your turn", { exact: true });
  await expect(yourTurn).toBeVisible({ timeout: BOT_TURN_ENDS_WITHIN_MS });
  await expect(page.getByRole("list", { name: "Tribes" }).getByRole("listitem")).toHaveCount(2);
  await closeGameWindow(page);
  await page.getByRole("button", { name: "End turn" }).click();
  await expect(page.getByRole("heading", { name: "Round 2" })).toBeVisible({
    timeout: BOT_TURN_ENDS_WITHIN_MS,
  });
  await expect(yourTurn).toBeVisible({ timeout: BOT_TURN_ENDS_WITHIN_MS });
});
