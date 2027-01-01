import { expect, type Page } from "@playwright/test";
import { acceptMatch } from "./acceptMatch";
import { clickTargetsUnder24Pixels } from "./clickTargetsUnder24Pixels";
import { closeGameWindow } from "./closeGameWindow";
import { createRoom } from "./createRoom";
import { inTurnOrder } from "./inTurnOrder";
import { joinRoom } from "./joinRoom";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { test } from "./test";
import { ownUnits } from "./ownUnits";
import { selectInList } from "./selectInList";

const SMALLEST_SCREEN = { width: 1280, height: 720 };

async function expectEveryClickTargetAtLeast24Pixels(page: Page): Promise<void> {
  expect(await clickTargetsUnder24Pixels(page)).toEqual([]);
}

async function expectEachGameWindowsTargetsAtLeast24Pixels(page: Page): Promise<void> {
  for (const [opener, window] of [
    [/^Discoveries/u, "Discoveries"],
    [/^Traditions/u, "Traditions"],
    [/^Inhospitable(?!:)/u, "Events"],
    [/^Menu$/u, "Game menu"],
  ] as const) {
    await page.getByRole("button", { name: opener }).click();
    await expect(page.getByRole("dialog", { name: window })).toBeVisible();
    await expectEveryClickTargetAtLeast24Pixels(page);
    await closeGameWindow(page);
  }
}

test("everything on the rules page a player clicks is at least 24 by 24 pixels at 1280x720", async ({
  page,
}) => {
  await page.setViewportSize(SMALLEST_SCREEN);
  await page.goto("/rules/");
  await expect(page.getByRole("heading", { level: 1, name: "Dawn of Man" })).toBeVisible();
  await expectEveryClickTargetAtLeast24Pixels(page);
});

test("everything a player clicks is at least 24 by 24 pixels at 1280x720", async ({
  page,
  browser,
  baseURL,
}) => {
  test.setTimeout(120_000);
  await page.setViewportSize(SMALLEST_SCREEN);
  await page.goto("/");
  await expect(page.getByRole("region", { name: "Lobby" })).toBeVisible();
  await expectEveryClickTargetAtLeast24Pixels(page);
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await joinRoom(bob, await createRoom(ann));
  await expect(page.getByRole("button", { name: "Accept" })).toBeVisible();
  await expectEveryClickTargetAtLeast24Pixels(page);
  await acceptMatch([ann, bob]);
  const [first] = await inTurnOrder(ann, bob);
  await selectInList(ownUnits(first.page).first());
  await expect(first.page.getByLabel("Hex board")).toBeVisible();
  await expectEveryClickTargetAtLeast24Pixels(first.page);
  await expectEachGameWindowsTargetsAtLeast24Pixels(first.page);
});
