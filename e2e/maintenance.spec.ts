import { expect, type APIRequestContext, type Page } from "@playwright/test";
import { MAINTENANCE_PATH } from "../src/shared/MAINTENANCE_PATH";
import { SITE_SECRET } from "../tools/harness/SITE_SECRET.ts";
import { acceptMatch } from "./acceptMatch";
import { checkAccountScreen } from "./checkAccountScreen";
import { createRoom } from "./createRoom";
import { endTurn } from "./endTurn";
import { inTurnOrder } from "./inTurnOrder";
import { MAINTENANCE_SERVER } from "./MAINTENANCE_SERVER";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { startMatch } from "./startMatch";
import { test } from "./test";

const TEST_TIME_MS = 180_000;
const MESSAGE = { name: "Dawn of Man is closed for maintenance." };
const CONTINUE = /^Continue match/u;

test.use({ baseURL: MAINTENANCE_SERVER.url });

async function switchOff(request: APIRequestContext): Promise<void> {
  const response = await request.post(MAINTENANCE_PATH, {
    headers: { Authorization: `Bearer ${SITE_SECRET}` },
    data: { isUnderMaintenance: false },
  });
  expect(response.ok()).toBe(true);
}

async function openMaintenancePage(page: Page): Promise<void> {
  await page.goto("/maintenance/");
  await page.getByLabel("The site's secret").fill(SITE_SECRET);
  await page.getByRole("button", { name: "Show the state" }).click();
}

async function expectMessageOnly(page: Page): Promise<void> {
  await expect(page.getByRole("heading", MESSAGE)).toBeVisible();
  await expect(page.getByRole("button")).toHaveText(["Try again"]);
  await expect(page.getByRole("link")).toHaveCount(0);
}

test.beforeEach(async ({ request }) => {
  await switchOff(request);
});

test.afterEach(async ({ request }) => {
  await switchOff(request);
});

test(
  "maintenance closes a match on every page, and afterwards the match goes on",
  { lock: "maintenance" },
  async ({ page: admin, browser }, testInfo) => {
    test.setTimeout(TEST_TIME_MS);
    async function newWindow(): Promise<Page> {
      return secondWindow(browser, admin, MAINTENANCE_SERVER.url);
    }
    const ann = playerOn(await newWindow(), "Ann");
    const bob = playerOn(await newWindow(), "Bob");
    const cid = playerOn(await newWindow(), "Cid");
    await startMatch(ann, bob);
    const [first, second] = await inTurnOrder(ann, bob);
    await endTurn(first, second);
    await createRoom(cid);

    await test.step("only the site's secret opens the switch", async () => {
      await admin.goto("/maintenance/");
      await admin.getByLabel("The site's secret").fill("not-the-secret");
      await admin.getByRole("button", { name: "Show the state" }).click();
      await expect(admin.getByRole("alert")).toHaveText("That is not the site's secret.");
      await openMaintenancePage(admin);
      await expect(admin.getByRole("heading", { name: "Maintenance is off" })).toBeVisible();
      await checkAccountScreen(admin, testInfo, "maintenance-off");
    });

    await test.step("switching it on shows the message on every open page at once", async () => {
      await admin.getByRole("button", { name: "Switch maintenance on" }).click();
      await expect(admin.getByText("Every room is closed.")).toBeVisible();
      for (const { page } of [ann, bob, cid]) {
        await expectMessageOnly(page);
      }
      await checkAccountScreen(ann.page, testInfo, "maintenance-message");
      await ann.page.getByRole("button", { name: "Try again" }).click();
      await expect(ann.page.getByText(/It is still closed/u)).toBeVisible();
    });

    await test.step("every page opened meanwhile shows it too", async () => {
      const visitor = await newWindow();
      for (const address of ["/", "/#sign-up", "/privacy/", "/test-room/", "/rules/#T2.1"]) {
        await visitor.goto("about:blank");
        await visitor.goto(address);
        await expectMessageOnly(visitor);
      }
      await checkAccountScreen(visitor, testInfo, "maintenance-rules-page");
      await visitor.close();
    });

    await test.step("a browser with the pass uses the site as before", async () => {
      await admin.getByRole("button", { name: "Use the site in this browser" }).click();
      await expect(admin.getByRole("link", { name: "To the lobby" })).toBeVisible();
      await checkAccountScreen(admin, testInfo, "maintenance-on");
      await createRoom(playerOn(admin, "Eve"));
      await admin.getByRole("button", { name: "Leave room" }).click();
      await expect(admin.getByRole("heading", { name: "Lobby" })).toBeVisible();
      await admin.goto("/rules/");
      await expect(admin.getByRole("heading", { level: 1, name: "Dawn of Man" })).toBeVisible();
      await expect(admin.getByRole("heading", MESSAGE)).toBeHidden();
    });

    await test.step("switched off, the match goes on from the same turn", async () => {
      await openMaintenancePage(admin);
      await admin.getByRole("button", { name: "Switch maintenance off" }).click();
      await expect(admin.getByRole("heading", { name: "Maintenance is off" })).toBeVisible();
      for (const { page } of [ann, bob]) {
        await page.getByRole("button", { name: "Try again" }).click();
        await page.getByRole("button", { name: CONTINUE }).click();
      }
      await acceptMatch([ann, bob]);
      await expect(second.page.getByText("Your turn", { exact: true })).toBeVisible();
      await expect(first.page.getByText(`${second.username}'s turn`)).toBeVisible();
    });
  },
);
