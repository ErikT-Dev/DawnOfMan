import { expect, type APIRequestContext, type Page } from "@playwright/test";
import { pieceText } from "../src/client/pieceText";
import { unitTilesAt } from "../src/client/unitTilesAt";
import { findEntryRejection } from "../src/rules/findEntryRejection";
import type { GameState } from "../src/rules/GameState";
import type { PlayerCount } from "../src/rules/PlayerCount";
import { seatTribeOf } from "../src/rules/seatTribeOf";
import { viewFor } from "../src/rules/viewFor";
import { withHexesFaceUp } from "../src/rules/withHexesFaceUp";
import type { HexKey } from "../src/shared/HexKey";
import { readRoomState } from "./readRoomState";
import type { ListedUnit } from "./ListedUnit";
import { ownUnitOn } from "./ownUnitOn";
import { selectInList } from "./selectInList";
import { tilesToChoose } from "./tilesToChoose";

const FIRST_VERSION = 0;

type ScoutingMatch = {
  readonly request: APIRequestContext;
  readonly code: string;
  readonly players: PlayerCount;
};

type ScoutedMove = {
  readonly turnedUp: ReadonlyArray<HexKey>;
  readonly movedTo: ListedUnit;
};

type ScoutingPlan = {
  readonly from: ListedUnit;
  readonly fogTiles: number;
  readonly first: { readonly at: HexKey; readonly place: number };
  readonly second: HexKey | undefined;
  readonly to: ListedUnit;
  readonly lastStep: "Move here" | "Stay here";
};

function plannedScouting(state: GameState): ScoutingPlan {
  const tribe = seatTribeOf(state, state.turn);
  const before = viewFor(state, tribe.seat, FIRST_VERSION);
  const plans = tribe.units.flatMap(({ at: unit, kind }, listedAt) => {
    const fog = unitTilesAt(before, unit)?.scout ?? [];
    return fog.map((at, place): ScoutingPlan => {
      const opened = withHexesFaceUp(state, [at]);
      const isEntered = findEntryRejection(opened, { tribe, from: unit, to: at }) === undefined;
      const view = viewFor(opened, tribe.seat, FIRST_VERSION);
      return {
        from: { place: listedAt, name: pieceText(before, kind, unit) },
        fogTiles: fog.length,
        first: { at, place },
        second: fog.find((other) => other !== at),
        to: { place: listedAt, name: pieceText(view, kind, isEntered ? at : unit) },
        lastStep: isEntered ? "Move here" : "Stay here",
      };
    });
  });
  const plan = plans.find(({ lastStep }) => lastStep === "Move here") ?? plans[0];
  if (plan === undefined) {
    throw new Error("no unit has a face-down hex next to it");
  }
  return plan;
}

export async function scoutAndMove(
  page: Page,
  { request, code, players }: ScoutingMatch,
): Promise<ScoutedMove> {
  const { state } = await readRoomState(request, code, players);
  const { from, fogTiles, first, second, to, lastStep } = plannedScouting(state);
  const currentStep = page.getByRole("list", { name: "Steps" }).locator("[aria-current=step]");
  const tiles = tilesToChoose(page);
  await selectInList(ownUnitOn(page, from));
  await page.getByRole("button", { name: /^Scout\b/u }).click();
  await expect(tiles).toHaveCount(fogTiles);
  await tiles.nth(first.place).click();
  if (second !== undefined) {
    await expect(currentStep).toHaveText(/Uncover a second tile$/u);
    await tiles.first().click();
  }
  await expect(currentStep).toHaveText(/Move or stay$/u);
  await tiles
    .and(page.getByRole("button", { name: new RegExp(`^${lastStep}: `, "u") }))
    .first()
    .click();
  await expect(ownUnitOn(page, to)).toBeVisible();
  return { turnedUp: second === undefined ? [first.at] : [first.at, second], movedTo: to };
}
