import { expect, type Page } from "@playwright/test";
import { checkScreen } from "./checkScreen";
import { createRoom } from "./createRoom";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { test } from "./test";

async function makeCreatedRoomsPublic(page: Page): Promise<void> {
  await page.route("**/api/site", async (route) => {
    const body = route.request().postData() ?? "";
    await route.continue({ postData: body.replace('"isPublic":false', '"isPublic":true') });
  });
}

test("a visitor sees a public room appear in the lobby and joins it with one click", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  const ann = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Ann");
  await makeCreatedRoomsPublic(ann.page);
  await page.goto("/");
  await expect(page.getByRole("region", { name: "Public rooms" })).toBeVisible();

  const code = await createRoom(ann);

  const join = page.getByRole("button", { name: `Join ${ann.username}` });
  await expect(join).toBeVisible();
  await checkScreen(page, testInfo, "lobby-public-rooms");
  await join.click();
  await expect(page.getByRole("heading", { name: "Waiting room" })).toBeVisible();
  await expect(page.getByRole("definition")).toHaveText(code);
  await expect(page.getByRole("heading", { name: "Players (2 of 2)" })).toBeVisible();
});
