import { expect, type Page } from "@playwright/test";
import { REASON_TEXTS } from "../src/client/REASON_TEXTS";
import type { OnlinePlayerView } from "../src/shared/OnlinePlayerView";
import { PROTOCOL_VERSION } from "../src/shared/PROTOCOL_VERSION";
import { accountIdFor } from "../src/shared/testing/accountIdFor";
import { checkAccountScreen } from "./checkAccountScreen";
import { chooseUsername } from "./chooseUsername";
import { expectConfirmEmailFocused } from "./expectConfirmEmailFocused";
import { hasVerticalScrolling } from "./hasVerticalScrolling";
import { logInAs } from "./logInAs";
import { nextRoomSocket } from "./nextRoomSocket";
import { openLinkEmailedTo } from "./openLinkEmailedTo";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { SEEN_ON_A_SLOW_COMPUTER_WITHIN_MS } from "./SEEN_ON_A_SLOW_COMPUTER_WITHIN_MS";
import { startMatch } from "./startMatch";
import { test } from "./test";

const PASSWORD = "hunter-gatherer";

async function pressLink(page: Page, name: string): Promise<void> {
  await page.getByRole("link", { name, exact: true }).focus();
  await page.keyboard.press("Enter");
}

async function expectSettings(page: Page): Promise<void> {
  await expect(page.getByRole("region", { name: "Account settings" })).toBeFocused();
}

test("a guest changes the username and the icon by keyboard, then logs out for good", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(120_000);
  const { username } = playerOn(page, "Ann");
  const newName = `${username} B`;
  const onlooker = await secondWindow(browser, page, baseURL ?? "");
  await onlooker.goto("/");
  const online = onlooker.getByRole("list", { name: /^Players online/u });
  await page.goto("/");
  await chooseUsername({ page, username });
  await page.getByRole("button", { name: "Create room" }).click();
  await expect(page.getByRole("heading", { name: "Waiting room" })).toBeVisible();
  await expect(online.getByText(username, { exact: true })).toBeVisible();
  await pressLink(page, "Account settings");
  await expectSettings(page);
  await checkAccountScreen(page, testInfo, "settings-of-a-guest");

  await pressLink(page, "Change username");
  await expect(page.getByRole("region", { name: "Change username" })).toBeFocused();
  await checkAccountScreen(page, testInfo, "change-username");
  await page.getByRole("textbox", { name: "Username" }).fill(`${username}  B`);
  await page.keyboard.press("Enter");
  await expect(page.getByRole("alert")).toHaveText(REASON_TEXTS.username_invalid);
  await page.getByRole("textbox", { name: "Username" }).fill(newName);
  await page.keyboard.press("Enter");
  await expectSettings(page);
  await expect(page.getByText(newName, { exact: true })).toBeVisible();
  await expect(online.getByText(newName, { exact: true })).toBeVisible();

  await pressLink(page, "Change icon");
  await expect(page.getByRole("region", { name: "Change icon" })).toBeFocused();
  await page.getByLabel("Picture colour").fill("#f0c477");
  await page.getByLabel("Background colour").fill("#f0c478");
  await page.getByRole("radio", { checked: true }).focus();
  await page.getByRole("radio", { name: "Walrus head" }).check();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("radio", { name: "Wolf head" })).toBeChecked();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("alert")).toHaveText(REASON_TEXTS.icon_colors_too_alike);
  await page.getByLabel("Background colour").fill("#1d3a5f");
  await checkAccountScreen(page, testInfo, "change-icon");
  await page.getByRole("button", { name: "Change icon" }).click();
  await expectSettings(page);
  await expect(page.getByText("Wolf head")).toBeVisible();

  await pressLink(page, "Log out");
  await expect(page.getByRole("region", { name: "Log out" })).toBeFocused();
  await expect(page.getByText(/cannot get back into this account/u)).toBeVisible();
  await checkAccountScreen(page, testInfo, "log-out-guest");
  await checkAccountScreen(onlooker, testInfo, "lobby-visitor");
  await page.getByRole("button", { name: "Log out for good" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: "Lobby" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Log in" })).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Username" })).not.toHaveValue("");
  await expect(online.getByText(newName, { exact: true })).toHaveCount(0);
});

test("a registered user confirms a new address, logs out and in, and deletes the account", async ({
  page,
  request,
}, testInfo) => {
  test.setTimeout(120_000);
  const { username } = playerOn(page, "Reg");
  const address = `${username.toLowerCase()}@example.com`;
  const newAddress = `new-${address}`;
  await page.goto("/#sign-up");
  await chooseUsername({ page, username });
  await page.getByRole("textbox", { name: "Email address" }).fill(address);
  await page.getByLabel("Password", { exact: true }).fill(PASSWORD);
  await page.keyboard.press("Enter");
  await expectConfirmEmailFocused(page);
  await page.getByRole("button", { name: "Back to the lobby" }).click();
  await expect(page.getByText(`Playing as ${username}`)).toBeVisible();
  await pressLink(page, "Account settings");
  await expectSettings(page);
  await expect(page.getByText(`${address} (not confirmed)`)).toBeVisible();
  await page.getByRole("button", { name: "Send the link again" }).click();
  await expect(page.getByRole("status")).toHaveText("A new link is on its way.");
  await checkAccountScreen(page, testInfo, "settings-unconfirmed");

  await pressLink(page, "Change email address");
  await expect(page.getByRole("region", { name: "Change email address" })).toBeFocused();
  await checkAccountScreen(page, testInfo, "change-email");
  await page.getByRole("textbox", { name: "New email address" }).fill(newAddress);
  await page.keyboard.press("Enter");
  await expectSettings(page);
  await expect(page.getByText(newAddress, { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Send the link again" }).click();
  await expect(page.getByRole("alert")).toHaveText(REASON_TEXTS.email_limit_reached);
  await checkAccountScreen(page, testInfo, "settings-email-limit");
  await openLinkEmailedTo(page, request, { kind: "confirm", address: newAddress });
  await page.getByRole("button", { name: "Confirm my address" }).click();
  await expect(page.getByRole("region", { name: "Your email address is confirmed" })).toBeFocused();
  await page.getByRole("button", { name: "Back to the lobby" }).click();
  await pressLink(page, "Account settings");
  await expect(page.getByText(`${newAddress} (confirmed)`)).toBeVisible();
  await checkAccountScreen(page, testInfo, "settings-confirmed");

  await pressLink(page, "Log out");
  await expect(page.getByText(/You keep your seat/u)).toBeVisible();
  await checkAccountScreen(page, testInfo, "log-out-registered");
  await page.getByRole("button", { name: "Log out", exact: true }).click();
  await pressLink(page, "Log in");
  await logInAs(page, newAddress, PASSWORD);
  await expect(page.getByText(`Playing as ${username}`)).toBeVisible();

  await pressLink(page, "Account settings");
  await pressLink(page, "Delete account");
  await expect(page.getByRole("region", { name: "Delete account" })).toBeFocused();
  await page.getByLabel("Password", { exact: true }).fill("not-the-password");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("alert")).toHaveText(REASON_TEXTS.password_wrong);
  await checkAccountScreen(page, testInfo, "delete-account");
  await page.getByLabel("Password", { exact: true }).fill(PASSWORD);
  await page.keyboard.press("Enter");
  await pressLink(page, "Log in");
  await logInAs(page, username, PASSWORD);
  await expect(page.getByRole("alert")).toHaveText(REASON_TEXTS.login_failed);
});

test("the settings open over a match, which keeps the name and icon of joining", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(120_000);
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await startMatch(ann, bob);
  await checkAccountScreen(page, testInfo, "tribes-with-icons");
  await page.getByRole("button", { name: "Menu" }).click();
  await pressLink(page, "Account settings");
  await expectSettings(page);
  await checkAccountScreen(page, testInfo, "settings-in-match");
  await pressLink(page, "Change username");
  await page.getByRole("textbox", { name: "Username" }).fill(`${ann.username} B`);
  await page.keyboard.press("Enter");
  await expectSettings(page);
  await page.getByRole("button", { name: "Back to the match" }).click();
  await expect(page.getByText(`${ann.username} (you) · `)).toBeVisible();
});

test("a long list of players online scrolls beside the lobby", async ({ page }, testInfo) => {
  const players = Array.from({ length: 80 }, (unused, index): OnlinePlayerView => ({
    account: accountIdFor(String(index)),
    username: `Swift River Hunter${String(index + 1)}`,
    icon: { picture: "owl", color: "#ffffff", background: "#7a2f1d" },
    status: index % 2 === 0 ? "online" : "in_a_match",
  }));
  await page.routeWebSocket(/players-online/u, (socket) => {
    socket.send(
      JSON.stringify({ type: "players_online", protocolVersion: PROTOCOL_VERSION, players }),
    );
  });
  await page.goto("/");
  const list = page.getByRole("complementary", { name: "Players online (80)" });
  await expect(list).toBeVisible();
  expect(await hasVerticalScrolling(page)).toBe(false);
  await checkAccountScreen(page, testInfo, "lobby-many-online");
  await list.focus();
  await page.keyboard.press("End");
  await expect(page.getByText("Swift River Hunter80", { exact: true })).toBeInViewport();
});

async function openLogOutInAnotherTab(page: Page): Promise<Page> {
  const otherTab = await page.context().newPage();
  await otherTab.goto("/#log-out");
  await expect(otherTab.getByRole("button", { name: "Log out for good" })).toBeVisible({
    timeout: SEEN_ON_A_SLOW_COMPUTER_WITHIN_MS,
  });
  return otherTab;
}

async function logOutForGood(tab: Page): Promise<void> {
  await tab.getByRole("button", { name: "Log out for good" }).click();
}

async function expectLoggedOutLobby(page: Page): Promise<void> {
  await expect(page.getByRole("heading", { name: "Lobby" })).toBeVisible({ timeout: 20_000 });
  await expect(page.getByRole("textbox", { name: "Username" })).not.toHaveValue("");
  await expect(page.getByText("Reconnecting")).toHaveCount(0);
}

test("a match moves to another tab, is taken back and shows the lobby as soon as its login ends", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(120_000);
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  const openingRoom = nextRoomSocket(page);
  await startMatch(playerOn(page, "Ann"), bob);
  const roomClosed = (await openingRoom).waitForEvent("close");
  const otherTab = await openLogOutInAnotherTab(page);
  await roomClosed;
  await expect(
    page.getByRole("heading", { name: "This room was opened somewhere else." }),
  ).toBeVisible();
  await checkAccountScreen(page, testInfo, "room-opened-elsewhere");
  await page.getByRole("button", { name: "Take it back" }).click();
  await expect(page.getByRole("heading", { name: "Round 1" })).toBeVisible();
  await logOutForGood(otherTab);
  await expectLoggedOutLobby(page);
  await expectLoggedOutLobby(otherTab);
});

test("a match tab that missed the end of its login finds out after a few tries", async ({
  page,
  browser,
  baseURL,
}) => {
  test.setTimeout(120_000);
  let roomConnections = 0;
  await page.routeWebSocket(/\/api\/rooms\//u, (socket) => {
    roomConnections += 1;
    const room = socket.connectToServer();
    room.onClose(() => {
      void socket.close({ code: 3001, reason: "lost" });
    });
  });
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await startMatch(playerOn(page, "Ann"), bob);
  const connectionsAtStart = roomConnections;
  const reconnecting = nextRoomSocket(page);
  const otherTab = await openLogOutInAnotherTab(page);
  const reconnected = await reconnecting;
  expect(roomConnections).toBe(connectionsAtStart + 1);
  await expect(page.getByText("The connection was lost. Reconnecting.")).toHaveCount(0);
  const connectionsBefore = roomConnections;
  const connectionLost = reconnected.waitForEvent("close");
  await logOutForGood(otherTab);
  await connectionLost;
  await expect(page.getByText("The connection was lost. Reconnecting.")).toBeVisible();
  await expectLoggedOutLobby(page);
  expect(roomConnections - connectionsBefore).toBe(3);
});
