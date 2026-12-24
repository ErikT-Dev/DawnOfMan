import { expect } from "@playwright/test";
import { checkAccountScreen } from "./checkAccountScreen";
import { createRoom } from "./createRoom";
import { hasVerticalScrolling } from "./hasVerticalScrolling";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { showPublicRooms } from "./showPublicRooms";
import { test } from "./test";

test("a visitor sees a public room appear in the lobby and joins it with one click", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  const ann = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Ann");
  await page.goto("/");
  await expect(page.getByRole("region", { name: "Public rooms" })).toBeVisible();

  const code = await createRoom(ann, { isPublic: true });

  const join = page.getByRole("button", { name: `Join ${ann.username}` });
  await expect(join).toBeVisible();
  await checkAccountScreen(page, testInfo, "lobby-public-rooms");
  await join.click();
  await expect(page.getByRole("heading", { name: "Waiting room" })).toBeVisible();
  await expect(page.getByRole("definition")).toHaveText(code);
  await expect(page.getByRole("heading", { name: "Players (2 of 2)" })).toBeVisible();
});

test("a long list of public rooms scrolls inside the lobby and is reached by keyboard", async ({
  page,
}, testInfo) => {
  await showPublicRooms(page, 40);
  await page.goto("/");
  const joins = page.getByRole("region", { name: "Public rooms" }).getByRole("button");
  await expect(joins).toHaveCount(40);
  expect(await hasVerticalScrolling(page)).toBe(false);
  await checkAccountScreen(page, testInfo, "lobby-many-rooms");
  await joins.last().focus();
  await expect(joins.last()).toBeInViewport();
});

test("the lobby says when no public room has a free place", async ({ page }, testInfo) => {
  await showPublicRooms(page, 0);
  await page.goto("/");
  await expect(page.getByText("No public room has a free place right now.")).toBeVisible();
  expect(await hasVerticalScrolling(page)).toBe(false);
  await checkAccountScreen(page, testInfo, "lobby-no-rooms");
});
