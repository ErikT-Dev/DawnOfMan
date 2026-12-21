import { expect, type Browser, type Page } from "@playwright/test";
import { EVENT_SPOT_NAMES } from "../src/shared/EVENT_SPOT_NAMES";
import { inTurnOrder } from "./inTurnOrder";
import type { Player } from "./Player";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { startMatch } from "./startMatch";

const MATCHES_TO_FIND_AN_EVENT_HEX = 8;
const UNIT_LAND = /, (?<land>[^,]+)$/u;

type Windows = {
  readonly browser: Browser;
  readonly page: Page;
  readonly baseURL: string;
};

function unitList(page: Page): ReturnType<Page["getByRole"]> {
  return page.getByRole("list", { name: "Your units", exact: true });
}

async function boardRows(page: Page): Promise<ReadonlyArray<readonly [string, string]>> {
  const board = page.getByLabel("Hex board");
  const terms = await board.getByRole("term").allInnerTexts();
  const definitions = await board.getByRole("definition").allInnerTexts();
  return terms.map((term, index) => [term, definitions[index] ?? ""] as const);
}

async function expectedSpots(page: Page, unit: string): Promise<ReadonlyArray<string>> {
  const spots = await page
    .getByRole("list", { name: "Event spots" })
    .getByRole("listitem")
    .allInnerTexts();
  const cards = spots.map((spot) => spot.trim().split("\n").at(-1)?.trim() ?? "");
  const rows = await boardRows(page);
  const extra = rows.find(([name]) => name === "Food or extra type")?.[1];
  const land = UNIT_LAND.exec(unit)?.groups?.["land"];
  return EVENT_SPOT_NAMES.filter((spot) => {
    const card = cards[EVENT_SPOT_NAMES.indexOf(spot)];
    return card !== undefined && (card === land || card === extra);
  });
}

async function eventHexUnit(page: Page): Promise<string | null> {
  let found: string | null = null;
  const units = await unitList(page).getByRole("button").allInnerTexts();
  for (const unit of units) {
    await unitList(page).getByRole("button", { name: unit, exact: true }).click();
    await expect(page.getByLabel("Hex board")).toBeVisible();
    const shown = (await boardRows(page))
      .filter(([name]) => name === "Event")
      .map(([, text]) => text.split(":")[0] ?? "");
    expect(shown).toEqual(await expectedSpots(page, unit));
    found ??= shown.length > 0 ? unit : null;
  }
  if (found !== null && found !== units.at(-1)) {
    await unitList(page).getByRole("button", { name: found, exact: true }).click();
  }
  return found;
}

async function startedMatch(annPage: Page, bobPage: Page): Promise<readonly [Player, Player]> {
  const ann = playerOn(annPage, "Ann");
  const bob = playerOn(bobPage, "Bob");
  await startMatch(ann, bob);
  return inTurnOrder(ann, bob);
}

export async function eventSpotsOnHexes(windows: Windows): Promise<Player | null> {
  for (let match = 0; match < MATCHES_TO_FIND_AN_EVENT_HEX; match += 1) {
    const annPage =
      match === 0
        ? windows.page
        : await secondWindow(windows.browser, windows.page, windows.baseURL);
    const bobPage = await secondWindow(windows.browser, windows.page, windows.baseURL);
    for (const player of await startedMatch(annPage, bobPage)) {
      if ((await eventHexUnit(player.page)) !== null) {
        return player;
      }
    }
    await bobPage.context().close();
    if (annPage !== windows.page) {
      await annPage.context().close();
    }
  }
  return null;
}
