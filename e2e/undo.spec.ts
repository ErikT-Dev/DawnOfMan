import { expect, type Locator, type Page } from "@playwright/test";
import type { GameState } from "../src/rules/GameState";
import { viewFor } from "../src/rules/viewFor";
import type { OwnPiece } from "../src/shared/OwnPiece";
import type { PlayerView } from "../src/shared/PlayerView";
import type { UnitActionType } from "../src/shared/UnitActionType";
import { boxOf } from "./boxOf";
import { changeMatchOn } from "./changeMatchOn";
import { checkScreen } from "./checkScreen";
import { endTurn } from "./endTurn";
import { FOUR_PLAYERS } from "./FOUR_PLAYERS";
import { islandWithPieces } from "./islandWithPieces";
import { latestViewIn } from "./latestViewIn";
import { matchAt } from "./matchAt";
import { ownUnits } from "./ownUnits";
import { partsWiderThanTheirPlace } from "./partsWiderThanTheirPlace";
import { playerOn } from "./playerOn";
import { selectInList } from "./selectInList";
import { showMadeUpView } from "./showMadeUpView";
import { startMatchOfTwo } from "./startMatchOfTwo";
import { tabTo } from "./tabTo";
import { test } from "./test";
import { tilesToChoose } from "./tilesToChoose";
import { tribeList } from "./tribeList";
import { TURN_TO_TAKE_BACK } from "./TURN_TO_TAKE_BACK";
import { tribesWithManyPieces } from "./tribesWithManyPieces";
import { unitThatCan } from "./unitThatCan";
import type { WatchedPlayer } from "./WatchedPlayer";
import { WorkerTraffic } from "./WorkerTraffic";

const NOTHING_DONE = "You have done nothing this turn that can be taken back.";
const REVEALED = "Your last action revealed something new, so it stays.";
const OTHER_PLAYER =
  "Your last action involved another player, or a player has left since, so it stays.";
const ROOM_TO_SPARE_PX = 5;

function undoButton(page: Page): Locator {
  return page.getByRole("button", { name: "Undo", exact: true });
}

function tribeCards(page: Page): Locator {
  return page.getByRole("list", { name: "Tribes", exact: true }).getByRole("listitem");
}

function takenBackOn(page: Page): Locator {
  return tribeCards(page).getByText(/^Took back/u);
}

function bottomBar(page: Page): Locator {
  return page.getByRole("region", { name: "Selected unit and turn" });
}

function unitToAct({ traffic }: WatchedPlayer, action: UnitActionType): OwnPiece {
  const unit = unitThatCan(latestViewIn(traffic), action);
  if (unit === undefined) {
    throw new Error(`no unit can ${action}`);
  }
  return unit;
}

function whatUndoBringsBack({ hexes, tribes, own }: PlayerView): unknown {
  return { hexes, tribes: tribes.map((tribe) => ({ ...tribe, timeBankMs: 0 })), own };
}

function entryOf({ page, traffic }: WatchedPlayer, { id }: OwnPiece): Locator {
  const place = latestViewIn(traffic).own.pieces.findIndex((piece) => piece.id === id);
  return tribeList(page).getByRole("button").nth(place);
}

async function actAndWait({ traffic }: WatchedPlayer, act: () => Promise<void>): Promise<void> {
  const { stateVersion } = latestViewIn(traffic);
  await act();
  await expect.poll(() => latestViewIn(traffic).stateVersion).toBeGreaterThan(stateVersion);
}

async function expectGreyedOut(page: Page, reason: string): Promise<void> {
  await undoButton(page).hover();
  await expect(page.getByRole("tooltip")).toHaveText(reason);
  await expect(undoButton(page)).toHaveAccessibleDescription(reason);
  await expect(undoButton(page)).toHaveAttribute("aria-disabled", "true");
}

function expectTakenBackTo(player: WatchedPlayer, before: PlayerView): void {
  expect(whatUndoBringsBack(latestViewIn(player.traffic))).toEqual(whatUndoBringsBack(before));
}

async function moveByMouse(player: WatchedPlayer): Promise<OwnPiece> {
  const mover = unitToAct(player, "move");
  await selectInList(entryOf(player, mover));
  await actAndWait(player, async () => tilesToChoose(player.page).first().click());
  return mover;
}

async function forageByMouse(player: WatchedPlayer): Promise<OwnPiece> {
  const forager = unitToAct(player, "forage");
  await selectInList(entryOf(player, forager));
  const forage = player.page.getByRole("button", { name: /^Forage the land/u });
  await actAndWait(player, async () => forage.click());
  return forager;
}

async function watchedAfterReload(page: Page): Promise<WatchedPlayer> {
  const player = { ...playerOn(page, "Watched"), traffic: new WorkerTraffic(page) };
  await page.reload();
  await expect(undoButton(page)).toBeVisible();
  return player;
}

function crowdedBar(stopReason: GameState["undoRecord"]["stopReason"]): PlayerView {
  const island = islandWithPieces({ units: 6, settlements: 3 });
  const tribes = island.tribes.map((tribe) => ({
    ...tribe,
    resources: { ...tribe.resources, Idea: 2 },
  }));
  const undoRecord = { ...island.undoRecord, stopReason };
  return viewFor({ ...island, tribes, undoRecord }, island.turn, 0);
}

async function linesOnCardWithTurn(page: Page): Promise<ReadonlyArray<number>> {
  return tribeCards(page)
    .nth(1)
    .evaluate((card) => {
      const lines = [...card.children, ...card.querySelectorAll("p > span:not([aria-live])")];
      return lines.map((line) =>
        Math.round(line.getBoundingClientRect().top - card.getBoundingClientRect().top),
      );
    });
}

async function outsideTheBarOrWiderThanTheirPlace(page: Page): Promise<ReadonlyArray<string>> {
  const bar = bottomBar(page);
  const buttons = ["Discoveries", "Traditions", "Undo", "End turn"].map((name) =>
    bar.getByRole("button", { name: new RegExp(`^${name}`, "u") }),
  );
  const around = await boxOf(bar);
  const problems = await Promise.all(
    buttons.map(async (button) => {
      const { x, y, width, height } = await boxOf(button);
      const isInside =
        x >= around.x + ROOM_TO_SPARE_PX &&
        y >= around.y + ROOM_TO_SPARE_PX &&
        x + width <= around.x + around.width - ROOM_TO_SPARE_PX &&
        y + height <= around.y + around.height - ROOM_TO_SPARE_PX;
      const wider = await partsWiderThanTheirPlace(button);
      return isInside ? wider : [...wider, `${await button.innerText()} leaves the bar`];
    }),
  );
  return problems.flat();
}

test("a player takes back a move and a forage, by mouse and by keyboard", async ({
  page,
  browser,
  baseURL,
  request,
}, testInfo) => {
  test.setTimeout(180_000);
  const match = await matchAt({ browser, page, baseURL, request }, TURN_TO_TAKE_BACK);
  const player = await watchedAfterReload(match.page);
  const window = player.page;
  const start = latestViewIn(player.traffic);

  await test.step("at the start of the turn it is greyed out", async () => {
    await expectGreyedOut(window, NOTHING_DONE);
    await checkScreen(window, testInfo, "nothing-to-take-back");
  });
  await test.step("a move is taken back by mouse, and its unit is selected", async () => {
    const mover = await moveByMouse(player);
    await selectInList(ownUnits(window).last());
    await actAndWait(player, async () => undoButton(window).click());
    expectTakenBackTo(player, start);
    await expect(entryOf(player, mover)).toHaveAttribute("aria-pressed", "true");
    await expectGreyedOut(window, NOTHING_DONE);
  });
  await test.step("a forage and a move are taken back by keyboard, one with each press", async () => {
    const forager = await forageByMouse(player);
    const foraged = latestViewIn(player.traffic);
    await moveByMouse(player);
    await checkScreen(window, testInfo, "two-actions-to-take-back");
    await tabTo(window, undoButton(window));
    await actAndWait(player, async () => window.keyboard.press("Enter"));
    expectTakenBackTo(player, foraged);
    await expect(undoButton(window)).toBeFocused();
    await actAndWait(player, async () => window.keyboard.press("Enter"));
    expectTakenBackTo(player, start);
    await expect(entryOf(player, forager)).toHaveAttribute("aria-pressed", "true");
    await expect(undoButton(window)).toBeFocused();
    await expect(window.getByRole("tooltip")).toHaveText(NOTHING_DONE);
    await checkScreen(window, testInfo, "all-taken-back");
  });
});

test("the grey Undo says what stays, and the bar has room for it with a large tribe", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(120_000);
  await startMatchOfTwo(browser, page, baseURL);
  for (const { stopReason, text } of [
    { stopReason: "undo_revealed", text: REVEALED },
    { stopReason: "undo_other_player", text: OTHER_PLAYER },
  ] as const) {
    await test.step(text, async () => {
      await showMadeUpView(page, crowdedBar(stopReason));
      await selectInList(ownUnits(page).last());
      await expect(page.getByRole("button", { name: "Scout", exact: true })).toBeVisible();
      await expectGreyedOut(page, text);
      expect(await outsideTheBarOrWiderThanTheirPlace(page)).toEqual([]);
      await checkScreen(page, testInfo, stopReason.replaceAll("_", "-"));
    });
  }
});

test("the other player sees how many actions were taken back, until the turn ends", async ({
  page,
  browser,
  baseURL,
  request,
}, testInfo) => {
  test.setTimeout(180_000);
  const match = await matchAt({ browser, page, baseURL, request }, TURN_TO_TAKE_BACK);
  const player = await watchedAfterReload(match.page);
  const other = await watchedAfterReload(match.otherPage);
  const start = latestViewIn(other.traffic);

  await test.step("nothing is said before the first Undo", async () => {
    await actAndWait(other, async () => {
      await moveByMouse(player);
    });
    await expect(takenBackOn(other.page)).toHaveCount(0);
  });
  await test.step("each Undo is counted in both windows, and the match is as before", async () => {
    await actAndWait(other, async () => undoButton(player.page).click());
    expectTakenBackTo(other, start);
    await expect(takenBackOn(other.page)).toHaveText("Took back 1 action");
    await expect(takenBackOn(other.page)).toBeInViewport({ ratio: 1 });
    await actAndWait(other, async () => {
      await forageByMouse(player);
    });
    await expect(takenBackOn(other.page)).toHaveText("Took back 1 action");
    await actAndWait(other, async () => undoButton(player.page).click());
    expectTakenBackTo(other, start);
    for (const window of [player.page, other.page]) {
      await expect(takenBackOn(window)).toHaveText("Took back 2 actions");
      await expect(tribeCards(window).nth(start.turn - 1)).toContainText("Took back 2 actions");
    }
    await checkScreen(other.page, testInfo, "what-the-other-player-sees");
  });
  await test.step("it is gone in the next turn", async () => {
    await endTurn(player, other);
    for (const window of [player.page, other.page]) {
      await expect(takenBackOn(window)).toHaveCount(0);
    }
  });
});

test("the count of actions taken back fits among four tribes with long names", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(120_000);
  await startMatchOfTwo(browser, page, baseURL);
  let takenBackCount = 0;
  const showAgain = await changeMatchOn(
    page,
    (view) => ({
      ...tribesWithManyPieces(view),
      takenBackCount,
      stateVersion: Number(view["stateVersion"]) + takenBackCount,
    }),
    FOUR_PLAYERS,
  );
  await expect(tribeCards(page)).toHaveCount(4);
  await expect(page.getByRole("region", { name: "Find on the map" })).toBeVisible();
  const placesBefore = await linesOnCardWithTurn(page);
  takenBackCount = 12;
  showAgain({});
  await expect(takenBackOn(page)).toHaveText("Took back 12 actions");
  await expect(takenBackOn(page)).toBeInViewport({ ratio: 1 });
  expect(await linesOnCardWithTurn(page)).toEqual(placesBefore);
  const card = tribeCards(page).nth(1);
  const around = await boxOf(card);
  const words = await boxOf(takenBackOn(page));
  expect(words.x + words.width).toBeLessThan(around.x + around.width - ROOM_TO_SPARE_PX);
  expect(words.y + words.height).toBeLessThan(around.y + around.height - ROOM_TO_SPARE_PX);
  expect(await partsWiderThanTheirPlace(card)).toEqual([]);
  await checkScreen(page, testInfo, "count-among-four-tribes");
});
