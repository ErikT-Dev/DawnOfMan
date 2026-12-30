import { expect, type Page } from "@playwright/test";
import { EVENT_SPOT_TEXTS } from "../src/client/EVENT_SPOT_TEXTS";
import { viewFor } from "../src/rules/viewFor";
import type { PlayerView } from "../src/shared/PlayerView";
import { checkScreen } from "./checkScreen";
import { closeGameWindow } from "./closeGameWindow";
import { endTurn } from "./endTurn";
import { inTurnOrder } from "./inTurnOrder";
import { islandWithMissingFood } from "./islandWithMissingFood";
import type { ListedUnit } from "./ListedUnit";
import { ownBoard } from "./ownBoard";
import { ownUnitOn } from "./ownUnitOn";
import type { Player } from "./Player";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { showMadeUpView } from "./showMadeUpView";
import { startMatch } from "./startMatch";
import { startMatchOfTwo } from "./startMatchOfTwo";
import { test } from "./test";

const FORAGING_GIVES = /Foraging gives(?<effect>.*?)(?:Exhaustion|Settlement|Event|$)/u;
const COST = /-\d+ (?<resource>\w+)/gu;
const COSTS_A_NEW_TRIBE_CAN_PAY = ["Food", "Health"];
const INHOSPITABLE = EVENT_SPOT_TEXTS.Inhospitable;

type Forager = {
  readonly player: Player;
  readonly unit: ListedUnit;
};

function unitList(page: Page): ReturnType<Page["getByRole"]> {
  return page.getByRole("list", { name: "Your units", exact: true });
}

async function hexBoardText(page: Page): Promise<string> {
  return (await page.getByLabel("Hex board").textContent()) ?? "";
}

async function isForageableByANewTribe(page: Page): Promise<boolean> {
  const text = await hexBoardText(page);
  const effect = FORAGING_GIVES.exec(text)?.groups?.["effect"] ?? "";
  return (
    !text.includes(INHOSPITABLE) &&
    [...effect.matchAll(COST)].every((cost) =>
      COSTS_A_NEW_TRIBE_CAN_PAY.includes(cost.groups?.["resource"] ?? ""),
    )
  );
}

async function forageableUnit(player: Player): Promise<Forager | null> {
  const names = await unitList(player.page).getByRole("button").allInnerTexts();
  for (const [place, name] of names.entries()) {
    const unit = { place, name };
    await ownUnitOn(player.page, unit).click();
    await expect(player.page.getByLabel("Hex board")).toBeVisible();
    if (await isForageableByANewTribe(player.page)) {
      return { player, unit };
    }
  }
  return null;
}

async function forageAndSeeTheUnitTapped({ player, unit }: Forager): Promise<void> {
  await player.page.getByRole("button", { name: "Forage the land" }).click();
  const tapped = ownUnitOn(player.page, { ...unit, name: `${unit.name}, tapped` });
  const letTheGainGo = player.page.getByRole("button", { name: /^Let the \w+ go$/u });
  await expect(tapped.or(letTheGainGo)).toBeVisible();
  if (await letTheGainGo.isVisible()) {
    await letTheGainGo.click();
  }
  await expect(tapped).toBeVisible();
  if (!(await player.page.getByLabel("Hex board").isVisible())) {
    await tapped.click();
  }
  await expect(player.page.getByLabel("Hex board")).not.toContainText("Exhaustion");
}

async function seeWhyForagingIsRefused(player: Player): Promise<void> {
  const forage = player.page.getByRole("button", { name: "Forage the land" });
  await expect(forage).toHaveAttribute("aria-disabled", "true");
  await forage.hover();
  await expect(player.page.getByRole("tooltip")).toBeVisible();
}

function viewOfThePlayerWithFood(food: number): PlayerView {
  const island = islandWithMissingFood(food);
  return viewFor(island, island.turn, 0);
}

test("a player forages the land a unit stands on and sees the unit tapped", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(120_000);
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await startMatch(ann, bob);
  const [first, second] = await inTurnOrder(ann, bob);

  await test.step("a player whose unit stands on a hex they can pay for forages it", async () => {
    const firstForager = await forageableUnit(first);
    if (firstForager !== null) {
      await forageAndSeeTheUnitTapped(firstForager);
      await checkScreen(first.page, testInfo, "foraged");
      return;
    }
    await endTurn(first, second);
    const secondForager = await forageableUnit(second);
    if (secondForager !== null) {
      await forageAndSeeTheUnitTapped(secondForager);
      await checkScreen(second.page, testInfo, "foraged");
      return;
    }
    await seeWhyForagingIsRefused(second);
    await checkScreen(second.page, testInfo, "forage-refused");
  });
});

test("a player short of Food sees on each button what they would pay in Food and Health", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(120_000);
  await startMatchOfTwo(browser, page, baseURL);
  const forage = page.getByRole("button", {
    name: "Forage the land: -1 Food -7 Health",
    exact: true,
  });
  const ability = ownBoard(page).getByRole("button", {
    name: "Use Cheese: -1 Food -1 Health",
    exact: true,
  });

  await test.step("with 1 Food, Health pays the rest", async () => {
    await showMadeUpView(page, viewOfThePlayerWithFood(1));
    await unitList(page).getByRole("button").first().click();
    await expect(page.getByRole("button", { name: "Scout", exact: true })).toBeVisible();
    await forage.scrollIntoViewIfNeeded();
    await ability.scrollIntoViewIfNeeded();
    await checkScreen(page, testInfo, "missing-food");
  });
  await test.step("the Traditions window shows it on spirit guidance 4", async () => {
    await page.getByRole("button", { name: "Traditions", exact: true }).click();
    await expect(
      page.getByRole("button", { name: "Receive spirit guidance 4, -1 Food -8 Health" }),
    ).toBeVisible();
    await checkScreen(page, testInfo, "missing-food-traditions");
    await closeGameWindow(page);
  });
  await test.step("without Food, scouting costs Health", async () => {
    await showMadeUpView(page, viewOfThePlayerWithFood(0));
    await unitList(page).getByRole("button").first().click();
    await expect(page.getByRole("button", { name: "Scout: -1 Health", exact: true })).toBeVisible();
    await checkScreen(page, testInfo, "missing-food-scouting");
  });
});
