import { expect, type Browser, type Page } from "@playwright/test";
import { closeGameWindow } from "./closeGameWindow";
import { discoverTechs } from "./discoverTechs";
import { inTurnOrder } from "./inTurnOrder";
import { ownBoard } from "./ownBoard";
import type { Player } from "./Player";
import { playerOn } from "./playerOn";
import { rowCards } from "./rowCards";
import { rowCardTechs } from "./rowCardTechs";
import { secondWindow } from "./secondWindow";
import { startMatch } from "./startMatch";
import { takeCard } from "./takeCard";

const MATCHES_TO_FIND_AN_ABILITY = 15;
const ABILITY_USABLE_AT_ONCE = /^(?<tech>Wide Diet|Insect Eating): Ability: /u;
const FOOD_TRACK = /Food\s*(?<food>\d+) of/u;

type AbilityCard = {
  readonly card: string;
  readonly abilityTech: string;
  readonly otherTech: string;
};

type Windows = {
  readonly browser: Browser;
  readonly page: Page;
  readonly baseURL: string;
};

async function abilityCardInRow(page: Page): Promise<AbilityCard | null> {
  for (const card of await rowCards(page)) {
    const techs = await rowCardTechs(page, card);
    const abilityTech = techs
      .map((tech) => ABILITY_USABLE_AT_ONCE.exec(tech)?.groups?.["tech"])
      .find((tech) => tech !== undefined);
    const otherTech = techs
      .map((tech) => tech.split(": ")[0] ?? "")
      .find((tech) => tech !== abilityTech);
    if (abilityTech !== undefined && otherTech !== undefined) {
      return { card, abilityTech, otherTech };
    }
  }
  return null;
}

async function foodOf(page: Page): Promise<number> {
  const tracks = (await ownBoard(page).getByLabel("Tracks").textContent()) ?? "";
  return Number(FOOD_TRACK.exec(tracks)?.groups?.["food"] ?? "-1");
}

async function discoverAndUse(page: Page, found: AbilityCard): Promise<void> {
  await takeCard(page, found.card);
  await discoverTechs(page, [found.abilityTech, found.otherTech]);
  await closeGameWindow(page);
  const abilities = ownBoard(page).getByRole("list", { name: "Abilities" });
  const use = abilities.getByRole("button", { name: `Use ${found.abilityTech}`, exact: true });
  await expect(use).toBeVisible();
  const foodBefore = await foodOf(page);
  await use.click();
  await expect.poll(async () => foodOf(page)).toBeGreaterThan(foodBefore);
}

async function startedMatch(annPage: Page, bobPage: Page): Promise<readonly [Player, Player]> {
  const ann = playerOn(annPage, "Ann");
  const bob = playerOn(bobPage, "Bob");
  await startMatch(ann, bob);
  return [ann, bob];
}

export async function useAnAbility(windows: Windows): Promise<Player | null> {
  for (let match = 0; match < MATCHES_TO_FIND_AN_ABILITY; match += 1) {
    const annPage =
      match === 0
        ? windows.page
        : await secondWindow(windows.browser, windows.page, windows.baseURL);
    const bobPage = await secondWindow(windows.browser, windows.page, windows.baseURL);
    const [first] = await inTurnOrder(...(await startedMatch(annPage, bobPage)));
    const found = await abilityCardInRow(first.page);
    if (found !== null) {
      await discoverAndUse(first.page, found);
      return first;
    }
    await bobPage.context().close();
    if (annPage !== windows.page) {
      await annPage.context().close();
    }
  }
  return null;
}
