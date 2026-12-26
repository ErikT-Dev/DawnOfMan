import { expect, type APIRequestContext, type Page } from "@playwright/test";
import { faceDownNeighbours } from "../src/client/faceDownNeighbours";
import { hexNameAt } from "../src/client/hexNameAt";
import { findEntryRejection } from "../src/rules/findEntryRejection";
import type { GameState } from "../src/rules/GameState";
import type { PlayerCount } from "../src/rules/PlayerCount";
import { seatTribeOf } from "../src/rules/seatTribeOf";
import { viewFor } from "../src/rules/viewFor";
import { withHexesFaceUp } from "../src/rules/withHexesFaceUp";
import type { HexKey } from "../src/shared/HexKey";
import { readRoomState } from "./readRoomState";
import { tilesToChoose } from "./tilesToChoose";

const FIRST_VERSION = 0;

type ScoutingMatch = {
  readonly request: APIRequestContext;
  readonly code: string;
  readonly players: PlayerCount;
};

type ScoutedMove = {
  readonly turnedUp: ReadonlyArray<HexKey>;
  readonly movedTo: string;
};

type ScoutingPlan = {
  readonly from: string;
  readonly fogTiles: number;
  readonly first: { readonly at: HexKey; readonly place: number };
  readonly second: HexKey | undefined;
  readonly to: string;
};

function plannedScouting(state: GameState): ScoutingPlan {
  const tribe = seatTribeOf(state, state.turn);
  const before = viewFor(state, tribe.seat, FIRST_VERSION);
  const [plan] = tribe.units.flatMap(({ at: unit }) => {
    const fog = faceDownNeighbours(before, unit);
    return fog.flatMap((at, place) => {
      const opened = withHexesFaceUp(state, [at]);
      return findEntryRejection(opened, { tribe, from: unit, to: at }) === undefined
        ? [
            {
              from: hexNameAt(before, unit),
              fogTiles: fog.length,
              first: { at, place },
              second: fog.find((other) => other !== at),
              to: hexNameAt(viewFor(opened, tribe.seat, FIRST_VERSION), at),
            },
          ]
        : [];
    });
  });
  if (plan === undefined) {
    throw new Error("no unit stands next to a face-down hex it can enter");
  }
  return plan;
}

export async function scoutAndMove(
  page: Page,
  { request, code, players }: ScoutingMatch,
): Promise<ScoutedMove> {
  const { state } = await readRoomState(request, code, players);
  const { from, fogTiles, first, second, to } = plannedScouting(state);
  const units = page.getByRole("list", { name: "Your units", exact: true });
  const currentStep = page.getByRole("list", { name: "Steps" }).locator("[aria-current=step]");
  const tiles = tilesToChoose(page);
  await units.getByRole("button", { name: `Human on ${from}`, exact: true }).click();
  await page.getByRole("button", { name: "Scout", exact: true }).click();
  await expect(tiles).toHaveCount(fogTiles);
  await tiles.nth(first.place).click();
  if (second !== undefined) {
    await expect(currentStep).toHaveText(/Uncover a second tile$/u);
    await tiles.first().click();
  }
  await expect(currentStep).toHaveText(/Move or stay$/u);
  await tiles.first().click();
  await expect(tiles.first()).toHaveText("Move");
  await tiles.first().click();
  await expect(units.getByRole("button", { name: `Human on ${to}`, exact: true })).toBeVisible();
  return { turnedUp: second === undefined ? [first.at] : [first.at, second], movedTo: to };
}
