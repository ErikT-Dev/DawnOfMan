import { expect, type Locator, type Page } from "@playwright/test";
import { checkScreen } from "./checkScreen";
import { endTurn } from "./endTurn";
import { inTurnOrder } from "./inTurnOrder";
import type { Player } from "./Player";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { startMatch } from "./startMatch";
import { test } from "./test";

const TURNS_TO_FIND_A_MASTER_TECH = 4;
const CARD_NUMBER = /^Card (?<card>\d+)$/u;
const MASTER_TECH = /^(?<tech>.+?): Master: /u;

type MasterCard = {
  readonly card: string;
  readonly masterTech: string;
  readonly otherTech: string;
};

function ownBoard(page: Page): Locator {
  return page.getByRole("region", { name: "Your board" });
}

async function rowCards(page: Page): Promise<ReadonlyArray<string>> {
  const headings = await page
    .getByRole("list", { name: "Card row" })
    .getByRole("heading")
    .allInnerTexts();
  return headings.map((heading) => CARD_NUMBER.exec(heading.trim())?.groups?.["card"] ?? "");
}

async function masterCardIn(page: Page, card: string): Promise<MasterCard | null> {
  const techs = await page
    .getByRole("list", { name: "Card row" })
    .getByRole("list", { name: `Card ${card} techs` })
    .getByRole("listitem")
    .allInnerTexts();
  const masterTech = techs
    .map((tech) => MASTER_TECH.exec(tech.trim())?.groups?.["tech"])
    .find((tech) => tech !== undefined);
  const otherTech = techs
    .map((tech) => tech.split(": ")[0] ?? "")
    .find((tech) => tech !== masterTech);
  return masterTech === undefined || otherTech === undefined
    ? null
    : { card, masterTech, otherTech };
}

async function masterCardInRow(page: Page): Promise<MasterCard | null> {
  for (const card of await rowCards(page)) {
    const found = await masterCardIn(page, card);
    if (found !== null) {
      return found;
    }
  }
  return null;
}

async function takeCard(page: Page, card: string): Promise<void> {
  await page.getByRole("button", { name: `Take card ${card}`, exact: true }).click();
  await expect(
    ownBoard(page).getByRole("list", { name: `Card ${card} techs`, exact: true }),
  ).toBeVisible();
}

async function discoverAndMaster(page: Page, found: MasterCard): Promise<void> {
  const techs = ownBoard(page).getByRole("list", { name: `Card ${found.card} techs`, exact: true });
  const discover = ownBoard(page).getByRole("group", { name: "Discover techs" });
  await discover.getByRole("checkbox", { name: found.masterTech, exact: true }).check();
  await discover.getByRole("checkbox", { name: found.otherTech, exact: true }).check();
  await discover.getByRole("button", { name: "Discover" }).click();
  await expect(techs).toContainText(`${found.masterTech}, discovered: Master:`);
  await expect(techs).toContainText(`${found.otherTech}, discovered`);
  await ownBoard(page)
    .getByRole("button", { name: `Master ${found.masterTech}`, exact: true })
    .click();
  await expect(techs).toContainText(`${found.masterTech}, discovered, mastered: Master:`);
  await expect(ownBoard(page).getByLabel("Tracks")).toContainText("Craft2");
}

async function takeAMasterCard(players: ReadonlyArray<Player>): Promise<Player | null> {
  for (let turn = 0; turn < TURNS_TO_FIND_A_MASTER_TECH; turn += 1) {
    const player = players[turn % players.length];
    const next = players[(turn + 1) % players.length];
    if (player === undefined || next === undefined) {
      return null;
    }
    const found = await masterCardInRow(player.page);
    if (found !== null) {
      await takeCard(player.page, found.card);
      await discoverAndMaster(player.page, found);
      return player;
    }
    const [first] = await rowCards(player.page);
    await takeCard(player.page, first ?? "");
    await endTurn(player, next);
  }
  return null;
}

test("a player takes a card from the row, discovers two of its techs and masters one", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(180_000);
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await startMatch(ann, bob);
  const players = await inTurnOrder(ann, bob);
  const master = await takeAMasterCard(players);
  expect(master).not.toBeNull();
  if (master !== null) {
    await checkScreen(master.page, testInfo, "card-mastered");
  }
});
