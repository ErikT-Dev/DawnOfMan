import { expect, type Page } from "@playwright/test";
import { acceptMatch } from "./acceptMatch";
import { createRoom } from "./createRoom";
import { expectOnlyLargerScreenMessage, TOO_NARROW_SCREEN } from "./expectOnlyLargerScreenMessage";
import { joinRoom } from "./joinRoom";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { test } from "./test";

async function expectOnlyTheMessageWhileTooNarrow(page: Page): Promise<void> {
  const size = page.viewportSize() ?? TOO_NARROW_SCREEN;
  await page.setViewportSize(TOO_NARROW_SCREEN);
  await expectOnlyLargerScreenMessage(page);
  await page.setViewportSize(size);
}

test("the rules page shows only the larger screen message under 1280 pixels wide", async ({
  page,
}) => {
  await page.goto("/rules/");
  await expect(page.getByRole("heading", { level: 1, name: "Dawn of Man" })).toBeVisible();
  await expectOnlyTheMessageWhileTooNarrow(page);
  await expect(page.getByRole("heading", { level: 1, name: "Dawn of Man" })).toBeVisible();
});

test("the waiting room and the game screen show only the larger screen message under 1280 pixels wide", async ({
  page,
  browser,
  baseURL,
}) => {
  test.setTimeout(120_000);
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await joinRoom(bob, await createRoom(ann));
  await expect(page.getByRole("button", { name: "Accept" })).toBeVisible();
  await expectOnlyTheMessageWhileTooNarrow(page);
  await acceptMatch([ann, bob]);
  await expectOnlyTheMessageWhileTooNarrow(page);
  await expect(page.getByRole("heading", { name: "Round 1" })).toBeVisible();
});
