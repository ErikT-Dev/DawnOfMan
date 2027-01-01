import { expect } from "@playwright/test";
import { ABILITY_CARD_IN_ROW } from "./ABILITY_CARD_IN_ROW";
import { checkScreen } from "./checkScreen";
import { discoveriesWindow } from "./discoveriesWindow";
import { MASTER_CARD_IN_ROW } from "./MASTER_CARD_IN_ROW";
import { matchAt } from "./matchAt";
import { openDiscoveries } from "./openDiscoveries";
import { partsWiderThanTheirPlace } from "./partsWiderThanTheirPlace";
import { showMadeUpView } from "./showMadeUpView";
import { startMatchOfTwo } from "./startMatchOfTwo";
import { takeAMasterCard } from "./takeAMasterCard";
import { test } from "./test";
import { useAnAbility } from "./useAnAbility";
import { viewWithCards } from "./viewWithCards";

const TEST_TIME_MS = 180_000;

test("a player takes a card from the row, learns one of its discoveries and masters it", async ({
  page,
  browser,
  baseURL,
  request,
}, testInfo) => {
  test.setTimeout(TEST_TIME_MS);
  const match = await matchAt({ browser, page, baseURL, request }, MASTER_CARD_IN_ROW);
  await takeAMasterCard(match.page, match.found);
  await checkScreen(match.page, testInfo, "card-mastered");
});

test("a player takes a card with an ability, learns the ability and uses it", async ({
  page,
  browser,
  baseURL,
  request,
}, testInfo) => {
  test.setTimeout(TEST_TIME_MS);
  const match = await matchAt({ browser, page, baseURL, request }, ABILITY_CARD_IN_ROW);
  await useAnAbility(match.page, match.found);
  await checkScreen(match.page, testInfo, "ability-used");
});

test("Discoveries shows every card whole, also the ones with the longest texts", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(TEST_TIME_MS);
  await startMatchOfTwo(browser, page, baseURL);
  const shown = discoveriesWindow(page);

  await test.step("one card held and two free holding places", async () => {
    const discovered = ["Different Sounds", "Body Language"];
    const held = [{ card: 7, discovered, mastered: ["Body Language"], chosen: {} }];
    await showMadeUpView(page, viewWithCards({ row: [2, 8, 15], held, masterTargets: [] }));
    await openDiscoveries(page);
    await expect(shown.getByText("Free holding place")).toHaveCount(2);
    expect(await partsWiderThanTheirPlace(shown)).toEqual([]);
    await checkScreen(page, testInfo, "discoveries");
  });

  await test.step("long texts, a choice to make and discoveries to master", async () => {
    const held = [
      { card: 138, discovered: ["Fertilizer"], mastered: [], chosen: {} },
      { card: 118, discovered: [], mastered: [], chosen: {} },
    ];
    const masterTargets = [{ kind: "tech", tech: "Fertilizer" }] as const;
    await showMadeUpView(page, viewWithCards({ row: [29, 88, 68], held, masterTargets }));
    await openDiscoveries(page);
    await shown.getByRole("radio", { name: "Sailboat" }).check();
    await expect(shown.getByRole("group", { name: "Choice for Sailboat" })).toBeVisible();
    const large = page.getByRole("img", { name: "Sailboat, shown large" });
    await expect(large).toBeInViewport({ ratio: 1 });
    expect(await partsWiderThanTheirPlace(shown)).toEqual([]);
    await checkScreen(page, testInfo, "discoveries-with-long-texts");
    await shown.getByRole("button", { name: "Master Fertilizer" }).scrollIntoViewIfNeeded();
    await checkScreen(page, testInfo, "discoveries-below");
  });
});
