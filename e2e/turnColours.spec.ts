import { expect, type Locator, type Page } from "@playwright/test";
import type { Tribe } from "../src/rules/Tribe";
import { viewFor } from "../src/rules/viewFor";
import { PLAYER_COLOURS } from "../src/shared/PLAYER_COLOURS";
import { SEATS } from "../src/shared/SEATS";
import { changeMatchOn } from "./changeMatchOn";
import { checkScreen } from "./checkScreen";
import { closeGameWindow } from "./closeGameWindow";
import { partlyDiscoveredIsland } from "./partlyDiscoveredIsland";
import { showMadeUpView } from "./showMadeUpView";
import { startMatchOfTwo } from "./startMatchOfTwo";
import { test } from "./test";
import { tribeEdgesOn } from "./tribeEdgesOn";
import { withFourTribes } from "./withFourTribes";

const CARD_COLOURS = {
  blue: "rgba(63, 91, 117, 0.85)",
  red: "rgba(132, 64, 47, 0.85)",
  purple: "rgba(95, 75, 110, 0.85)",
  yellow: "rgba(125, 100, 42, 0.85)",
} as const;

function endTurnButton(page: Page): Locator {
  return page.getByRole("button", { name: "End turn", exact: true });
}

function discoveriesButton(page: Page): Locator {
  return page.getByRole("button", { name: /^Discoveries/u });
}

async function picturesOf(button: Locator): Promise<ReadonlyArray<string | undefined>> {
  return button.evaluate((shown) => {
    const { backgroundImage, borderImageSource } = getComputedStyle(shown);
    return [backgroundImage, borderImageSource].map(
      (picture) => /([a-z-]+)\.webp/u.exec(picture)?.[1],
    );
  });
}

async function showOwnTribe(
  page: Page,
  change: { readonly areTapped: boolean; readonly ideas: number },
): Promise<void> {
  const island = partlyDiscoveredIsland();
  const tribes = island.tribes.map((tribe): Tribe => ({
    ...tribe,
    units: tribe.units.map((unit) => ({ ...unit, isTapped: change.areTapped })),
    resources: { ...tribe.resources, Idea: change.ideas },
  }));
  await showMadeUpView(page, viewFor({ ...island, tribes }, island.turn, 0));
  await expect(endTurnButton(page)).toBeVisible();
}

async function cardShades(page: Page): Promise<ReadonlyArray<string | undefined>> {
  const cards = page.getByRole("list", { name: "Tribes", exact: true }).getByRole("listitem");
  return cards.evaluateAll((shown) =>
    shown.map((card) => /rgba\([^)]*\)/u.exec(getComputedStyle(card).backgroundImage)?.[0]),
  );
}

test("End turn and Discoveries change colour when the turn is done or an Idea can be used", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(120_000);
  await startMatchOfTwo(browser, page, baseURL);

  await test.step("an untapped unit and no Idea leave both as usual", async () => {
    await showOwnTribe(page, { areTapped: false, ideas: 0 });
    expect(await picturesOf(endTurnButton(page))).toEqual(["ochre", "ochre-edge"]);
    expect(await picturesOf(discoveriesButton(page))).toEqual(["hide", "hide-edge"]);
  });
  await test.step("an Idea makes Discoveries lavender, and its open window adds a golden edge", async () => {
    await showOwnTribe(page, { areTapped: true, ideas: 1 });
    expect(await picturesOf(endTurnButton(page))).toEqual(["ochre", "ochre-edge"]);
    expect(await picturesOf(discoveriesButton(page))).toEqual(["lavender", "lavender-edge"]);
    await expect(discoveriesButton(page)).toHaveAccessibleDescription("You have an Idea to use.");
    await checkScreen(page, testInfo, "idea-to-use");
    await discoveriesButton(page).click();
    expect(await picturesOf(discoveriesButton(page))).toEqual(["lavender", "chosen-edge"]);
    await checkScreen(page, testInfo, "idea-to-use-window");
    await closeGameWindow(page);
  });
  await test.step("tapped units and no Idea make End turn terracotta", async () => {
    await showOwnTribe(page, { areTapped: true, ideas: 0 });
    expect(await picturesOf(endTurnButton(page))).toEqual(["terracotta", "terracotta-edge"]);
    expect(await picturesOf(discoveriesButton(page))).toEqual(["hide", "hide-edge"]);
    await expect(endTurnButton(page)).toHaveAccessibleDescription(
      "All your units are tapped and you have no Idea left.",
    );
    await checkScreen(page, testInfo, "turn-done");
  });
});

test("the card of the tribe whose turn it is has that tribe's colour", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(120_000);
  await startMatchOfTwo(browser, page, baseURL);
  for (const seat of SEATS) {
    const colour = PLAYER_COLOURS[seat];
    await test.step(`the ${colour} tribe's turn`, async () => {
      await changeMatchOn(page, (view) => ({ ...withFourTribes(view, []), turn: seat }), {});
      await expect
        .poll(() => cardShades(page))
        .toEqual(SEATS.map((other) => (other === seat ? CARD_COLOURS[colour] : undefined)));
      expect(await tribeEdgesOn(page)).toEqual(
        SEATS.map((other) => (other === seat ? "gold" : "soot")),
      );
      await checkScreen(page, testInfo, `turn-of-${colour}`);
    });
  }
});
