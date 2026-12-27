import { expect } from "@playwright/test";
import { checkScreen } from "./checkScreen";
import { discoveriesWindow } from "./discoveriesWindow";
import { matchAt } from "./matchAt";
import { openDiscoveries } from "./openDiscoveries";
import { PAINTED_CARD_IN_ROW } from "./PAINTED_CARD_IN_ROW";
import { test } from "./test";

const TEST_TIME_MS = 180_000;

test("pointing at a tech or reaching it with the keyboard shows its picture large", async ({
  page,
  browser,
  baseURL,
  request,
}, testInfo) => {
  test.setTimeout(TEST_TIME_MS);
  const match = await matchAt({ browser, page, baseURL, request }, PAINTED_CARD_IN_ROW);
  const loaded: Array<string> = [];
  match.page.on("request", (sent) => {
    if (sent.url().includes("/tech-pictures/large/")) {
      loaded.push(sent.url());
    }
  });
  await openDiscoveries(match.page);
  const tech = match.found;
  const small = discoveriesWindow(match.page).getByRole("button", { name: `Picture of ${tech}` });
  const large = match.page.getByRole("img", { name: `${tech}, shown large` });
  await small.scrollIntoViewIfNeeded();
  await expect(large).toBeHidden();
  expect(loaded).toEqual([]);

  await small.hover();
  await expect(large).toBeInViewport({ ratio: 1 });
  await expect(large).toHaveJSProperty("naturalWidth", 1050);
  expect(loaded).toHaveLength(1);
  await checkScreen(match.page, testInfo, "tech-picture-large");

  await match.page.mouse.move(0, 0);
  await expect(large).toBeHidden();

  await small.focus();
  await match.page.keyboard.press("Tab");
  await match.page.keyboard.press("Shift+Tab");
  await expect(small).toBeFocused();
  await expect(large).toBeInViewport({ ratio: 1 });
  await match.page.keyboard.press("Tab");
  await expect(large).toBeHidden();
});
