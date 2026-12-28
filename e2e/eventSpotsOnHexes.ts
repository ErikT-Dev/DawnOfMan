import { expect, type Page } from "@playwright/test";
import { EVENT_SPOT_NAMES } from "../src/shared/EVENT_SPOT_NAMES";
import type { ListedUnit } from "./ListedUnit";
import { ownUnitOn } from "./ownUnitOn";

const UNIT_LAND = / in (?<land>[^,]+)/u;

function unitList(page: Page): ReturnType<Page["getByRole"]> {
  return page.getByRole("list", { name: "Your units", exact: true });
}

async function boardRows(page: Page): Promise<ReadonlyArray<readonly [string, string]>> {
  const board = page.getByLabel("Hex board");
  const terms = await board.getByRole("term").allInnerTexts();
  const definitions = await board.getByRole("definition").allInnerTexts();
  return terms.map((term, index) => [term, definitions[index] ?? ""] as const);
}

async function expectedEvents(page: Page, unit: string): Promise<ReadonlyArray<string>> {
  const spots = await page
    .getByRole("list", { name: "Event spots" })
    .getByRole("listitem")
    .allInnerTexts();
  const cards = spots.map((spot) => spot.trim().split("\n").at(-1)?.trim() ?? "");
  const rows = await boardRows(page);
  const extra = rows.find(([name]) => name === "Food or extra type")?.[1];
  const land = UNIT_LAND.exec(unit)?.groups?.["land"];
  const event = EVENT_SPOT_NAMES.find((spot) => {
    const card = cards[EVENT_SPOT_NAMES.indexOf(spot)];
    return card !== undefined && (card === land || card === extra);
  });
  return event === undefined ? [] : [event];
}

async function eventHexUnit(page: Page): Promise<ListedUnit | null> {
  let found: ListedUnit | null = null;
  const names = await unitList(page).getByRole("button").allInnerTexts();
  for (const [place, name] of names.entries()) {
    const unit = { place, name };
    await ownUnitOn(page, unit).click();
    await expect(page.getByLabel("Hex board")).toBeVisible();
    const shown = (await boardRows(page))
      .filter(([name]) => name === "Event")
      .map(([, text]) => text.split(":")[0] ?? "");
    expect(shown).toEqual(await expectedEvents(page, name));
    found ??= shown.length > 0 ? unit : null;
  }
  if (found !== null && found.place !== names.length - 1) {
    await ownUnitOn(page, found).click();
  }
  return found;
}

export async function eventSpotsOnHexes(page: Page): Promise<void> {
  expect(await eventHexUnit(page)).not.toBeNull();
}
