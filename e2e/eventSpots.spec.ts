import { expect } from "@playwright/test";
import { checkScreen } from "./checkScreen";
import { eventSpotsOnHexes } from "./eventSpotsOnHexes";
import { test } from "./test";

test("a player sees each event spot's effect on the hexes of its type", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(240_000);
  const viewer = await eventSpotsOnHexes({ browser, page, baseURL: baseURL ?? "" });
  expect(viewer).not.toBeNull();
  if (viewer !== null) {
    await checkScreen(viewer.page, testInfo, "event-spot-on-hex");
  }
});
