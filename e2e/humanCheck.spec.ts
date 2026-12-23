import { expect, type Page } from "@playwright/test";
import { REASON_TEXTS } from "../src/client/REASON_TEXTS";
import { checkScreen } from "./checkScreen";
import { playerOn } from "./playerOn";
import { test } from "./test";

type StandInCheck = "asks_to_tick" | "is_refused" | "breaks";

async function askForRoom(page: Page, check: StandInCheck): Promise<void> {
  await page.addInitScript((mode) => {
    Reflect.set(window, "humanCheckStandIn", mode);
  }, check);
  await page.goto("/");
  await page.getByRole("textbox", { name: "Username" }).fill(playerOn(page, "Ann").username);
  await page.getByRole("button", { name: "Create room" }).click();
}

test("a new player ticks the human check by keyboard for the guest and for the room", async ({
  page,
}, testInfo) => {
  await askForRoom(page, "asks_to_tick");
  const check = page.getByRole("region", { name: "Checking that you are a person" });
  await expect(check).toBeFocused();
  await expect(check.getByRole("checkbox")).toBeVisible();
  await checkScreen(page, testInfo, "human-check");
  const guestMade = page.waitForResponse("**/api/site");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Space");
  await guestMade;
  await expect(page.getByText("Playing as")).toBeVisible();
  await expect(check.getByRole("checkbox")).toBeVisible();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Space");
  await expect(page.getByRole("heading", { name: "Waiting room" })).toBeVisible();
});

for (const check of ["is_refused", "breaks"] as const) {
  test(`a human check that ${check.replace("_", " ")} is told and leaves the lobby open`, async ({
    page,
  }) => {
    await askForRoom(page, check);
    await expect(page.getByRole("alert")).toHaveText(REASON_TEXTS.human_check_failed);
    await expect(page.getByRole("textbox", { name: "Username" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Create room" })).toBeEnabled();
  });
}
