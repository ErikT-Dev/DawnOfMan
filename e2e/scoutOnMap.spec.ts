import { expect, type Page } from "@playwright/test";
import { unitTilesAt } from "../src/client/unitTilesAt";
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
import { middleOf } from "./middleOf";
import { sentIntents } from "./sentIntents";
import { showMadeUpView } from "./showMadeUpView";
import { startMatchOfTwo } from "./startMatchOfTwo";
import { steadyMapPicture } from "./steadyMapPicture";
import { test } from "./test";
import { tileBelow } from "./tileBelow";
import { tilesToChoose } from "./tilesToChoose";
import { tilesToChooseUnder } from "./tilesToChooseUnder";
import { ownUnits } from "./ownUnits";
import { selectInList } from "./selectInList";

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
    const fog = unitTilesAt(viewFor(state, seat, 0), unit)?.scout ?? [];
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

async function currentStepOf(page: Page): Promise<string | null> {
  return page
    .getByRole("list", { name: "Steps" })
    .locator("[aria-current=step]")
    .getAttribute("aria-label");
}

test("a player scouts on the map in three steps", async ({ page, browser, baseURL }, testInfo) => {
  test.setTimeout(120_000);
  await startMatchOfTwo(browser, page, baseURL);
  const { before, halfway, lastStep } = scoutingWithAStorm();
  const tiles = tilesToChoose(page);
  const finished = sentIntents(page, "finish_scouting");

  await test.step("the tiles in the fog next to the unit glow", async () => {
    await showMadeUpView(page, before);
    const units = ownUnits(page);
    const place = before.tribes
      .find(({ seat }) => seat === before.seat)
      ?.units.findIndex(({ at }) => at === halfway.own.scouting?.unit);
    await selectInList(units.nth(place ?? 0));
    await page.getByRole("button", { name: "Scout", exact: true }).click();
    expect(await currentStepOf(page)).toBe("Uncover a tile");
    await expect(tiles.first()).toHaveText("Uncover");
    await expect
      .poll(() => tilesToChooseUnder(page, page.getByRole("region", { name: "Scouting" })))
      .toBe(0);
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
  await test.step("one click lets the unit move or stay, and the stormy tile says why it is closed", async () => {
    await showMadeUpView(page, lastStep);
    await expect(tiles).toHaveText(["Move here", "Stay here"]);
    await expect(page.getByRole("list", { name: "Tiles that cannot be entered" })).toHaveText(
      "Storm: closed",
    );
    expect(await currentStepOf(page)).toBe("Move or stay");
    expect(await clickTargetsUnder24Pixels(page)).toEqual([]);
    await steadyMapPicture(page);
    await checkScreen(page, testInfo, "scouting-last-step");
    for (const { x, y } of [await middleOf(tiles.first()), await tileBelow(tiles.first())]) {
      await page.mouse.move(x, y);
      await page.mouse.down({ clickCount: 2 });
      await page.mouse.up({ clickCount: 2 });
      await expect(tiles).toHaveText(["Move here", "Stay here"]);
    }
    for (const key of ["Enter", "Space"]) {
      await page.evaluate(() => {
        if (document.activeElement instanceof HTMLElement) {
          document.activeElement.blur();
        }
      });
      await page.keyboard.down(key);
      await tiles.first().focus();
      await page.keyboard.down(key);
      await page.keyboard.up(key);
      await expect(tiles).toHaveText(["Move here", "Stay here"]);
    }
    expect(finished()).toEqual([]);
    await tiles.last().press("Enter");
    await expect.poll(() => finished().map(({ moveTo }) => moveTo)).toEqual([undefined]);
    await page.reload();
    await expect(tiles).toHaveText(["Move here", "Stay here"]);
    await tiles.first().click();
    await expect
      .poll(() => finished().map(({ moveTo }) => moveTo))
      .toEqual([undefined, lastStep.own.scouting?.canEnter[0]]);
  });
});
