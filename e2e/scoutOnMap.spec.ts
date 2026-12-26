import { expect, type Page } from "@playwright/test";
import { faceDownNeighbours } from "../src/client/faceDownNeighbours";
import { apply } from "../src/rules/apply";
import { createMatch } from "../src/rules/createMatch";
import type { GameState } from "../src/rules/GameState";
import { seatTribeOf } from "../src/rules/seatTribeOf";
import { viewFor } from "../src/rules/viewFor";
import { EVENT_CARDS } from "../src/shared/EVENT_CARDS";
import type { GameIntent } from "../src/shared/GameIntent";
import type { HexKey } from "../src/shared/HexKey";
import type { PlayerView } from "../src/shared/PlayerView";
import { checkScreen } from "./checkScreen";
import { clickTargetsUnder24Pixels } from "./clickTargetsUnder24Pixels";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { showMadeUpView } from "./showMadeUpView";
import { startMatch } from "./startMatch";
import { steadyMapPicture } from "./steadyMapPicture";
import { test } from "./test";
import { tilesToChoose } from "./tilesToChoose";

const ISLAND_SEED = 11;

type ScoutingViews = {
  readonly before: PlayerView;
  readonly halfway: PlayerView;
  readonly lastStep: PlayerView;
};

function applied(state: GameState, intent: GameIntent): GameState {
  const result = apply(state, { ...intent, by: state.turn, receivedAt: Date.now() });
  if (!result.ok) {
    throw new Error(result.error);
  }
  return result.value;
}

function stormOn(state: GameState, at: HexKey): GameState["events"] {
  const land = state.hexes.find((hex) => hex.at === at)?.land;
  return [EVENT_CARDS.find((card) => card === land) ?? "Empty", "Empty", "Empty"];
}

function scoutingWithAStorm(): ScoutingViews {
  const { state } = createMatch(2, ISLAND_SEED, Date.now());
  const seat = state.turn;
  const [found] = seatTribeOf(state, seat).units.flatMap(({ at: unit }) => {
    const fog = faceDownNeighbours(viewFor(state, seat, 0), unit);
    const pairs = fog.flatMap((at) =>
      fog.filter((other) => other !== at).map((stormy) => ({ at, stormy })),
    );
    return pairs.flatMap(({ at, stormy }) => {
      const start = { ...state, events: stormOn(state, stormy) };
      const halfway = applied(start, { type: "start_scouting", unit, at });
      const end = applied(halfway, { type: "uncover", at: stormy });
      const [before, between, lastStep] = [start, halfway, end].map((shown) =>
        viewFor(shown, seat, 0),
      );
      return before !== undefined &&
        between !== undefined &&
        lastStep?.own.scouting?.canEnter.length === 1 &&
        lastStep.own.scouting.cannotEnter[0]?.why === "storm"
        ? [{ before, halfway: between, lastStep }]
        : [];
    });
  });
  if (found === undefined) {
    throw new Error("no unit can find one open and one stormy hex");
  }
  return found;
}

async function tilesHiddenByTheSteps(page: Page): Promise<number> {
  const steps = await page.getByRole("region", { name: "Scouting" }).boundingBox();
  const labels = await tilesToChoose(page).all();
  const boxes = await Promise.all(labels.map((label) => label.boundingBox()));
  const lowest = (steps?.y ?? 0) + (steps?.height ?? 0);
  return boxes.filter((box) => box === null || box.y < lowest).length;
}

async function currentStepOf(page: Page): Promise<string | null> {
  return page
    .getByRole("list", { name: "Steps" })
    .locator("[aria-current=step]")
    .getAttribute("aria-label");
}

test("a player scouts on the map in three steps", async ({ page, browser, baseURL }, testInfo) => {
  test.setTimeout(120_000);
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await startMatch(ann, bob);
  const { before, halfway, lastStep } = scoutingWithAStorm();
  const tiles = tilesToChoose(page);

  await test.step("the tiles in the fog next to the unit glow", async () => {
    await showMadeUpView(page, before);
    const units = page.getByRole("list", { name: "Your units", exact: true });
    const place = before.tribes
      .find(({ seat }) => seat === before.seat)
      ?.units.findIndex(({ at }) => at === halfway.own.scouting?.unit);
    await units
      .getByRole("button")
      .nth(place ?? 0)
      .click();
    await page.getByRole("button", { name: "Scout", exact: true }).click();
    expect(await currentStepOf(page)).toBe("Uncover a tile");
    await expect(tiles.first()).toHaveText("Uncover");
    await expect.poll(() => tilesHiddenByTheSteps(page)).toBe(0);
    await steadyMapPicture(page);
    await checkScreen(page, testInfo, "scouting-first-tile");
  });
  await test.step("the first tile is open and the others still glow", async () => {
    await showMadeUpView(page, halfway);
    await expect(tiles).toHaveCount(halfway.own.scouting?.canUncover.length ?? 0);
    expect(await currentStepOf(page)).toBe("Uncover a second tile");
    await steadyMapPicture(page);
    await checkScreen(page, testInfo, "scouting-second-tile");
  });
  await test.step("the unit moves or stays, and the stormy tile says why it is closed", async () => {
    await showMadeUpView(page, lastStep);
    await expect(tiles).toHaveText(["Move here", "Stay here"]);
    await expect(page.getByRole("list", { name: "Tiles that cannot be entered" })).toHaveText(
      "Storm: closed",
    );
    expect(await currentStepOf(page)).toBe("Move or stay");
    expect(await clickTargetsUnder24Pixels(page)).toEqual([]);
    await steadyMapPicture(page);
    await checkScreen(page, testInfo, "scouting-last-step");
    await tiles.last().click();
    await expect(tiles.last()).toHaveText("Stay");
  });
});
