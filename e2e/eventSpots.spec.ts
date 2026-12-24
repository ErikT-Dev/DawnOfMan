import { checkScreen } from "./checkScreen";
import { eventSpotsOnHexes } from "./eventSpotsOnHexes";
import { matchAt } from "./matchAt";
import { test } from "./test";
import { UNIT_ON_EVENT_HEX } from "./UNIT_ON_EVENT_HEX";

test("a player sees each event spot's effect on the hexes of its type", async ({
  page,
  browser,
  baseURL,
  request,
}, testInfo) => {
  test.setTimeout(180_000);
  const viewer = await matchAt({ browser, page, baseURL, request }, UNIT_ON_EVENT_HEX);
  await eventSpotsOnHexes(viewer.page);
  await checkScreen(viewer.page, testInfo, "event-spot-on-hex");
});
