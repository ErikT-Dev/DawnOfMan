import { expect, type Page } from "@playwright/test";
import { EVENT_SPOT_TEXTS } from "../src/client/EVENT_SPOT_TEXTS";
import { REASON_TEXTS } from "../src/client/REASON_TEXTS";
import { checkScreen } from "./checkScreen";
import { endTurn } from "./endTurn";
import { inTurnOrder } from "./inTurnOrder";
import type { ListedUnit } from "./ListedUnit";
import { ownUnitOn } from "./ownUnitOn";
import type { Player } from "./Player";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { startMatch } from "./startMatch";
import { test } from "./test";

const FORAGING_GIVES = /Foraging gives(?<effect>.*?)(?:Exhaustion|Settlement|Event|$)/u;
const COST = /-\d+ (?<resource>\w+)/gu;
const COST_A_NEW_TRIBE_CAN_PAY = "Health";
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
    [...effect.matchAll(COST)].every(
      (cost) => cost.groups?.["resource"] === COST_A_NEW_TRIBE_CAN_PAY,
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

async function forageAndSeeTheRefusal(player: Player): Promise<void> {
  await player.page.getByRole("button", { name: "Forage the land" }).click();
  await expect(player.page.getByRole("alert")).toHaveText(REASON_TEXTS.cannot_pay);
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
    await forageAndSeeTheRefusal(second);
    await checkScreen(second.page, testInfo, "forage-refused");
  });
});
