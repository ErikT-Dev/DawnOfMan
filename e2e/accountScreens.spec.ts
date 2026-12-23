import { expect, type Page, type TestInfo } from "@playwright/test";
import { REASON_TEXTS } from "../src/client/REASON_TEXTS";
import { checkScreen } from "./checkScreen";
import { clickTargetsUnder24Pixels } from "./clickTargetsUnder24Pixels";
import { linkEmailedTo } from "./linkEmailedTo";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { startMatch } from "./startMatch";
import { test } from "./test";

const PASSWORD = "hunter-gatherer";
const NEW_PASSWORD = "new-password-1";

async function checkAccountScreen(page: Page, testInfo: TestInfo, name: string): Promise<void> {
  expect(await clickTargetsUnder24Pixels(page)).toEqual([]);
  await checkScreen(page, testInfo, name);
}

async function openLink(page: Page, link: string): Promise<void> {
  await page.goto("about:blank");
  await page.goto(link);
}

async function logIn(page: Page, usernameOrEmail: string, password: string): Promise<void> {
  await page.getByLabel("Username or email address").fill(usernameOrEmail);
  await page.getByLabel("Password", { exact: true }).fill(password);
  await page.keyboard.press("Enter");
}

test("a new player signs up by keyboard, confirms the address, logs in elsewhere and resets the password", async ({
  page,
  browser,
  baseURL,
  request,
}, testInfo) => {
  test.setTimeout(150_000);
  const { username } = playerOn(page, "Ann");
  const address = `${username.toLowerCase()}@example.com`;
  await page.goto("/");
  await page.getByRole("link", { name: "Sign up" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("region", { name: "Sign up" })).toBeFocused();
  await checkAccountScreen(page, testInfo, "sign-up");
  await page.getByLabel("Username").fill(username);
  await page.keyboard.press("Tab");
  await page.keyboard.type("not-an-address");
  await page.keyboard.press("Tab");
  await page.keyboard.type(PASSWORD);
  await page.keyboard.press("Enter");
  await expect(page.getByRole("alert")).toHaveText(REASON_TEXTS.email_invalid);
  await checkAccountScreen(page, testInfo, "sign-up-refused");
  await page.getByLabel("Email address").fill(address);
  await page.keyboard.press("Enter");
  await expect(page.getByRole("region", { name: "Confirm your email address" })).toBeFocused();
  await expect(page.getByText(/spam folder/u)).toBeVisible();
  await checkAccountScreen(page, testInfo, "signed-up");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(page.getByText(`Playing as ${username}`)).toBeVisible();
  await checkAccountScreen(page, testInfo, "lobby-registered");

  const confirmLink = await linkEmailedTo(request, { kind: "confirm", address });
  await openLink(page, confirmLink);
  await page.getByRole("button", { name: "Confirm my address" }).click();
  await expect(page.getByRole("region", { name: "Your email address is confirmed" })).toBeFocused();
  await checkAccountScreen(page, testInfo, "email-confirmed");
  await openLink(page, confirmLink);
  await expect(page.getByRole("region", { name: "Confirm your email address" })).toBeFocused();
  await checkAccountScreen(page, testInfo, "confirm-email");
  await page.getByRole("button", { name: "Confirm my address" }).click();
  await expect(page.getByRole("region", { name: /^This link has expired/u })).toBeFocused();
  await checkAccountScreen(page, testInfo, "link-expired");

  const elsewhere = await secondWindow(browser, page, baseURL ?? "");
  await elsewhere.goto("/");
  await elsewhere.getByRole("link", { name: "Log in" }).click();
  await expect(elsewhere.getByRole("region", { name: "Log in" })).toBeFocused();
  await checkAccountScreen(elsewhere, testInfo, "log-in");
  await logIn(elsewhere, username, NEW_PASSWORD);
  await expect(elsewhere.getByRole("alert")).toHaveText(REASON_TEXTS.login_failed);
  await logIn(elsewhere, address, PASSWORD);
  await expect(elsewhere.getByText(`Playing as ${username}`)).toBeVisible();

  const forgetful = await secondWindow(browser, page, baseURL ?? "");
  await forgetful.goto("/");
  await forgetful.getByRole("link", { name: "Log in" }).click();
  await forgetful.getByRole("link", { name: "Forgotten password" }).click();
  await expect(forgetful.getByRole("region", { name: "Forgotten password" })).toBeFocused();
  await checkAccountScreen(forgetful, testInfo, "forgotten-password");
  await forgetful.getByLabel("Email address").fill(address);
  await forgetful.keyboard.press("Enter");
  await expect(forgetful.getByRole("region", { name: "Look in your email" })).toBeFocused();
  await checkAccountScreen(forgetful, testInfo, "reset-requested");
  await forgetful.getByRole("button", { name: "Back to the lobby" }).click();
  const guest = playerOn(forgetful, "Guest");
  await forgetful.getByRole("textbox", { name: "Username" }).fill(guest.username);
  await forgetful.getByRole("button", { name: "Create room" }).click();
  await expect(forgetful.getByRole("heading", { name: "Waiting room" })).toBeVisible();
  await checkAccountScreen(forgetful, testInfo, "waiting-room-of-a-guest");

  const resetLink = await linkEmailedTo(request, { kind: "reset", address });
  await openLink(forgetful, resetLink);
  await expect(forgetful.getByText(guest.username)).toBeVisible();
  await checkAccountScreen(forgetful, testInfo, "set-password");
  await forgetful.getByRole("textbox", { name: "New password" }).fill(NEW_PASSWORD);
  await forgetful.keyboard.press("Enter");
  await expect(forgetful.getByText(`Playing as ${username}`)).toBeVisible();
  await openLink(forgetful, resetLink);
  await forgetful.getByRole("textbox", { name: "New password" }).fill(NEW_PASSWORD);
  await forgetful.keyboard.press("Enter");
  await expect(forgetful.getByRole("link", { name: "Ask for a new link" })).toBeVisible();
});

test("a guest signs up during a match by keyboard, with the human check over the game screen", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(120_000);
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await startMatch(ann, bob);
  await page.evaluate(() => {
    Reflect.set(window, "humanCheckStandIn", "asks_to_tick");
  });
  await page.getByRole("button", { name: "Menu" }).click();
  await page.getByRole("link", { name: "Sign up" }).click();
  await expect(page.getByRole("region", { name: "Sign up" })).toBeFocused();
  await expect(page.getByLabel("Username")).toHaveValue(ann.username);
  await checkAccountScreen(page, testInfo, "sign-up-in-match");
  await page.getByLabel("Email address").fill(`${ann.username.toLowerCase()}@example.com`);
  await page.keyboard.press("Tab");
  await page.keyboard.type(PASSWORD);
  await page.keyboard.press("Enter");
  const check = page.getByRole("region", { name: "Checking that you are a person" });
  await expect(check).toBeFocused();
  await checkScreen(page, testInfo, "sign-up-in-match-human-check");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Space");
  await expect(page.getByRole("region", { name: "Confirm your email address" })).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("region", { name: "Confirm your email address" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "End turn" })).toBeVisible();
  await page.getByRole("button", { name: "Menu" }).click();
  await expect(page.getByRole("link", { name: "Rules" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Sign up" })).toHaveCount(0);
});
