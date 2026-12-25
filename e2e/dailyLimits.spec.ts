import { expect, type Page } from "@playwright/test";
import * as v from "valibot";
import { PROTOCOL_VERSION } from "../src/shared/PROTOCOL_VERSION";
import type { ReasonCode } from "../src/shared/ReasonCode";
import { changeMatchOn } from "./changeMatchOn";
import { checkAccountScreen } from "./checkAccountScreen";
import { createRoom } from "./createRoom";
import { inTurnOrder } from "./inTurnOrder";
import { joinRoom } from "./joinRoom";
import { playerOn } from "./playerOn";
import { ROOM_CONNECTION } from "./ROOM_CONNECTION";
import { secondWindow } from "./secondWindow";
import { startMatch } from "./startMatch";
import { test } from "./test";

const TEST_TIME_MS = 90_000;
const ACTION_SCHEMA = v.looseObject({ actionId: v.string(), stateVersion: v.number() });

async function refuseActionsOn(page: Page, reason: ReasonCode): Promise<void> {
  await page.routeWebSocket(ROOM_CONNECTION, (socket) => {
    const server = socket.connectToServer();
    socket.onMessage((message) => {
      const action = v.safeParse(ACTION_SCHEMA, JSON.parse(String(message)));
      if (action.success) {
        const { actionId } = action.output;
        const protocolVersion = PROTOCOL_VERSION;
        socket.send(JSON.stringify({ type: "rejected", protocolVersion, actionId, reason }));
      } else {
        server.send(message);
      }
    });
  });
  await page.reload();
}

test("a full room that the site's matches of the day hold back says so", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(TEST_TIME_MS);
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  const code = await createRoom(playerOn(page, "Ann"));
  await changeMatchOn(page, (view) => view, { isHeldBack: true, startQuestionEndsAt: null });
  await joinRoom(bob, code);
  await expect(page.getByRole("heading", { name: "Players (2 of 2)" })).toBeVisible();
  await expect(
    page.getByText("Daily game limit reached, try again after 00:00 UTC"),
  ).toBeInViewport({ ratio: 1 });
  await checkAccountScreen(page, testInfo, "room-held-back");
});

test("a player at the actions of the day is told that the turn can still end", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(TEST_TIME_MS);
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await startMatch(ann, bob);
  const [first] = await inTurnOrder(ann, bob);
  await refuseActionsOn(first.page, "daily_limit_reached");
  await first.page.getByRole("button", { name: "End turn" }).click();
  await expect(first.page.getByRole("alert")).toBeInViewport({ ratio: 1 });
  await expect(first.page.getByRole("alert")).toContainText("you can only end your turn");
  await expect(first.page.getByRole("button", { name: "End turn" })).toBeEnabled();
  await checkAccountScreen(first.page, testInfo, "actions-of-the-day");
});
