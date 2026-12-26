import { expect, type APIRequestContext, type Locator, type Page } from "@playwright/test";
import { hexNameAt } from "../src/client/hexNameAt";
import { findEntryRejection } from "../src/rules/findEntryRejection";
import type { GameState } from "../src/rules/GameState";
import { hexNeighbours } from "../src/rules/hexNeighbours";
import { isFaceDownAt } from "../src/rules/isFaceDownAt";
import type { PlayerCount } from "../src/rules/PlayerCount";
import { seatTribeOf } from "../src/rules/seatTribeOf";
import { viewFor } from "../src/rules/viewFor";
import { withHexesFaceUp } from "../src/rules/withHexesFaceUp";
import type { HexKey } from "../src/shared/HexKey";
import { readRoomState } from "./readRoomState";

const FACE_DOWN_AT = /^Face-down hex (?<q>-?\d+),(?<r>-?\d+)$/u;
const FIRST_VERSION = 0;

type ScoutingMatch = {
  readonly request: APIRequestContext;
  readonly code: string;
  readonly players: PlayerCount;
};

type ScoutedMove = {
  readonly turnedUp: ReadonlyArray<HexKey>;
  readonly movedFrom: string;
  readonly movedTo: string;
};

type ScoutingPlan = {
  readonly first: HexKey;
  readonly from: string;
  readonly firstFaceDown: string;
  readonly to: string;
};

function plannedScouting(state: GameState): ScoutingPlan {
  const tribe = seatTribeOf(state, state.turn);
  const [plan] = tribe.units.flatMap(({ at: unit }) =>
    hexNeighbours(unit)
      .filter((at) => isFaceDownAt(state, at))
      .flatMap((at) => {
        const opened = withHexesFaceUp(state, [at]);
        const before = viewFor(state, tribe.seat, FIRST_VERSION);
        const after = viewFor(opened, tribe.seat, FIRST_VERSION);
        return findEntryRejection(opened, { tribe, from: unit, to: at }) === undefined
          ? [
              {
                first: at,
                from: hexNameAt(before, unit),
                firstFaceDown: hexNameAt(before, at),
                to: hexNameAt(after, at),
              },
            ]
          : [];
      }),
  );
  if (plan === undefined) {
    throw new Error("no unit stands next to a face-down hex it can enter");
  }
  return plan;
}

function choices(page: Page, list: string): Locator {
  return page.getByRole("list", { name: list, exact: true });
}

async function choose(page: Page, list: string, name: string): Promise<void> {
  await choices(page, list).getByRole("button", { name, exact: true }).click();
}

function hexKeyOf(name: string): HexKey {
  const groups = FACE_DOWN_AT.exec(name)?.groups;
  expect(groups).toBeDefined();
  return `${Number(groups?.["q"])},${Number(groups?.["r"])}`;
}

async function turnUpAnother(page: Page): Promise<ReadonlyArray<HexKey>> {
  const another = choices(page, "Turn up another");
  const moveOnto = choices(page, "Move onto");
  await expect(another.or(moveOnto)).toBeVisible();
  if (await moveOnto.isVisible()) {
    return [];
  }
  const button = another.getByRole("button").first();
  const name = await button.innerText();
  await button.click();
  await expect(moveOnto).toBeVisible();
  return [hexKeyOf(name)];
}

export async function scoutAndMove(
  page: Page,
  { request, code, players }: ScoutingMatch,
): Promise<ScoutedMove> {
  const { state } = await readRoomState(request, code, players);
  const { first, from, firstFaceDown, to } = plannedScouting(state);
  await choose(page, "Your units", `Human on ${from}`);
  await page.getByRole("button", { name: "Scout", exact: true }).click();
  await choose(page, "Turn up first", firstFaceDown);
  const later = await turnUpAnother(page);
  await choose(page, "Move onto", to);
  await expect(
    choices(page, "Your units").getByRole("button", { name: `Human on ${to}`, exact: true }),
  ).toBeVisible();
  return { turnedUp: [first, ...later], movedFrom: from, movedTo: to };
}
