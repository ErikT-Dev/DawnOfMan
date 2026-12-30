import { expect, type Page } from "@playwright/test";
import { checkAccountScreen } from "./checkAccountScreen";
import { chooseUsername } from "./chooseUsername";
import { expectOnlyLargerScreenMessage, TOO_NARROW_SCREEN } from "./expectOnlyLargerScreenMessage";
import { hasVerticalScrolling } from "./hasVerticalScrolling";
import { playerOn } from "./playerOn";
import { test } from "./test";

const SECTIONS_IN_ORDER = [
  "Who runs Dawn of Man",
  "What is stored and why",
  "How long",
  "Who else handles it",
  "Picture credits",
  "Your choices",
];

async function expectPrivacyNotice(page: Page): Promise<void> {
  await expect(page.getByRole("heading", { level: 1, name: "Privacy notice" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2 })).toHaveText(SECTIONS_IN_ORDER);
  for (const section of ["Who runs Dawn of Man", "Your choices"]) {
    await expect(
      page.getByRole("region", { name: section }).getByRole("link", { name: /@/u }),
    ).toHaveText("contact@example.com");
  }
}

async function openFromLinkIn(page: Page, region: string): Promise<void> {
  const link = page
    .getByRole("region", { name: region, exact: true })
    .getByRole("link", { name: "Privacy notice" });
  await link.focus();
  const [notice] = await Promise.all([
    page.context().waitForEvent("page"),
    page.keyboard.press("Enter"),
  ]);
  expect(new URL(notice.url()).pathname).toBe("/privacy/");
  await expectPrivacyNotice(notice);
  await notice.close();
}

test("anyone opens the privacy notice, with its sections in order", async ({ page }, testInfo) => {
  await page.goto("/privacy/");
  await expectPrivacyNotice(page);
  await expect(page.getByRole("region", { name: "Picture credits" })).toContainText(
    "The pictures are shown with rough edges and in other colours.",
  );
  await checkAccountScreen(page, testInfo, "privacy-notice");
  await page.getByRole("link", { name: "licence file" }).click();
  await expect(page.getByText(/Icons made by Lorc/u)).toBeVisible();
});

test("the privacy notice shows only the larger screen message under 1280 pixels wide", async ({
  page,
}) => {
  await page.setViewportSize(TOO_NARROW_SCREEN);
  await page.goto("/privacy/");
  await expectOnlyLargerScreenMessage(page);
});

test("signup and the account settings link to the privacy notice", async ({ page }, testInfo) => {
  await page.goto("/#sign-up");
  await openFromLinkIn(page, "Sign up");
  await page.getByRole("button", { name: "Back to the lobby" }).click();
  await chooseUsername(playerOn(page, "Ann"));
  await page.getByRole("button", { name: "Create room" }).click();
  await expect(page.getByRole("heading", { name: "Waiting room" })).toBeVisible();
  await page.getByRole("link", { name: "Sign up" }).click();
  await expect(page.getByRole("region", { name: "Sign up" })).toBeFocused();
  expect(await hasVerticalScrolling(page)).toBe(false);
  await page.getByRole("button", { name: "Back to the waiting room" }).click();
  await page.getByRole("link", { name: "Account settings" }).click();
  await openFromLinkIn(page, "Account settings");
  expect(await hasVerticalScrolling(page)).toBe(false);
  await checkAccountScreen(page, testInfo, "settings-with-privacy-notice");
});
