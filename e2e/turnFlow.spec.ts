import { expect, type Browser, type Locator, type Page } from "@playwright/test";
import type { OwnPiece } from "../src/shared/OwnPiece";
import type { PlayerView } from "../src/shared/PlayerView";
import type { UnitActionType } from "../src/shared/UnitActionType";
import { checkScreen } from "./checkScreen";
import { endTurn } from "./endTurn";
import { inTurnOrder } from "./inTurnOrder";
import { latestViewIn } from "./latestViewIn";
import { loseFirstUnit } from "./loseFirstUnit";
import { mapViewButtons } from "./mapViewButtons";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { selectByKeyboard } from "./selectByKeyboard";
import { selectedTilePanel } from "./selectedTilePanel";
import { selectInList } from "./selectInList";
import { startMatch } from "./startMatch";
import { tabTo } from "./tabTo";
import { test } from "./test";
import { tilesToChoose } from "./tilesToChoose";
import { tribeList } from "./tribeList";
import { unitButtonsOnMap } from "./unitButtonsOnMap";
import { unitToLoseOn } from "./unitToLoseOn";
import type { WatchedPlayer } from "./WatchedPlayer";
import { WorkerTraffic } from "./WorkerTraffic";

const MOST_ZOOM_STEPS = 9;

function watched(page: Page, name: string): WatchedPlayer {
  return { ...playerOn(page, name), traffic: new WorkerTraffic(page) };
}

async function startWatchedMatch(
  browser: Browser,
  page: Page,
  baseURL: string | undefined,
): Promise<readonly [WatchedPlayer, WatchedPlayer]> {
  const ann = watched(page, "Ann");
  const bob = watched(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await startMatch(ann, bob);
  const [first] = await inTurnOrder(ann, bob);
  return first.page === ann.page ? [ann, bob] : [bob, ann];
}

function pieceThatCan(view: PlayerView, action: UnitActionType): OwnPiece | undefined {
  const { pieces, actionChecks } = view.own;
  const able = actionChecks.units.filter(({ actions }) =>
    actions.some((offered) => offered.action === action && offered.check.kind === "possible"),
  );
  return pieces.find(({ kind, at }) => kind === "unit" && able.some(({ unit }) => unit === at));
}

function selectionAfterActingWith({ own }: PlayerView, id: number): number {
  const index = own.pieces.findIndex((piece) => piece.id === id);
  const line = [...own.pieces.slice(index), ...own.pieces.slice(0, index)];
  const next = line.find(({ kind, at }) =>
    own.actionChecks.units.some(({ unit, canAct }) => kind === "unit" && unit === at && canAct),
  );
  return next?.id ?? id;
}

function firstOfTheTurn({ own, tribes, seat }: PlayerView): number | undefined {
  const units = own.pieces.filter(({ kind }) => kind === "unit");
  const tapped = tribes
    .find((tribe) => tribe.seat === seat)
    ?.units.flatMap(({ at, isTapped }) => (isTapped ? [at] : []));
  const untapped = units.filter(({ at }) => tapped?.includes(at) === false);
  const able = untapped.find(({ at }) =>
    own.actionChecks.units.some(({ unit, canAct }) => unit === at && canAct),
  );
  return (able ?? untapped[0])?.id;
}

async function expectSelected({ page, traffic }: WatchedPlayer, id: number): Promise<void> {
  const place = latestViewIn(traffic).own.pieces.findIndex((piece) => piece.id === id);
  const entries = tribeList(page).getByRole("button");
  await expect(entries.nth(place)).toHaveAttribute("aria-pressed", "true");
}

async function expectTurnToBeginWithAUnit(player: WatchedPlayer): Promise<void> {
  await expect(player.page.getByText("Your turn", { exact: true })).toBeVisible();
  const view = latestViewIn(player.traffic);
  const first = firstOfTheTurn(view);
  if (first === undefined) {
    throw new Error("a new tribe has an untapped unit");
  }
  await expectSelected(player, first);
}

async function zoomInUntilShown(page: Page, label: Locator): Promise<void> {
  const zoomIn = mapViewButtons(page).getByRole("button", { name: "Zoom in" });
  for (let step = 0; step < MOST_ZOOM_STEPS && !(await label.isVisible()); step += 1) {
    await tabTo(page, zoomIn);
    await page.keyboard.press("Enter");
  }
}

async function scoutByKeyboard({ page, traffic }: WatchedPlayer): Promise<void> {
  async function pressEnterAndWait(): Promise<void> {
    const { stateVersion } = latestViewIn(traffic);
    await page.keyboard.press("Enter");
    await expect.poll(() => latestViewIn(traffic).stateVersion).toBeGreaterThan(stateVersion);
  }
  const scout = unitButtonsOnMap(page)
    .filter({ hasText: /^Scout/u })
    .first();
  await zoomInUntilShown(page, scout);
  await tabTo(page, scout);
  await pressEnterAndWait();
  while (latestViewIn(traffic).own.scouting !== null) {
    await expect(tilesToChoose(page).first()).toBeFocused();
    await pressEnterAndWait();
  }
}

async function selectPiece({ page, traffic }: WatchedPlayer, { id }: OwnPiece): Promise<void> {
  const place = latestViewIn(traffic).own.pieces.findIndex((piece) => piece.id === id);
  await selectInList(tribeList(page).getByRole("button").nth(place));
}

async function expectSelectionToGoOnFrom(
  { page, traffic }: WatchedPlayer,
  acted: OwnPiece,
  versionBefore: number,
): Promise<void> {
  await expect.poll(() => latestViewIn(traffic).stateVersion).toBeGreaterThan(versionBefore);
  const view = latestViewIn(traffic);
  if (view.waitingChoice !== null) {
    await page.getByRole("button", { name: /^Let the \w+ go$/u }).click();
    await expect.poll(() => latestViewIn(traffic).waitingChoice).toBeNull();
  }
  const after = latestViewIn(traffic);
  const selected = selectionAfterActingWith(after, acted.id);
  const entries = tribeList(page).getByRole("button");
  await expect(entries.and(page.locator("[aria-pressed=true]"))).toHaveCount(1);
  await expect(
    entries.nth(after.own.pieces.findIndex(({ id }) => id === selected)),
  ).toHaveAttribute("aria-pressed", "true");
}

test("the selection goes with a unit that moves, and on to the next unit in line", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(120_000);
  const [player, other] = await startWatchedMatch(browser, page, baseURL);

  await test.step("a double click on a tile moves the unit there and leaves it selected", async () => {
    const before = latestViewIn(player.traffic);
    const mover = pieceThatCan(before, "move");
    if (mover === undefined) {
      throw new Error("no unit of a new tribe can move");
    }
    await selectPiece(player, mover);
    await tilesToChoose(player.page).first().dblclick();
    await expectSelectionToGoOnFrom(player, mover, before.stateVersion);
    await checkScreen(player.page, testInfo, "selection-after-a-move");
  });
  await test.step("a unit that forages gives the selection to the next one", async () => {
    const before = latestViewIn(player.traffic);
    const forager = pieceThatCan(before, "forage");
    if (forager === undefined) {
      return;
    }
    await selectPiece(player, forager);
    await player.page.getByRole("button", { name: /^Forage the land/u }).click();
    await expectSelectionToGoOnFrom(player, forager, before.stateVersion);
  });
  await test.step("ending the turn clears the selection", async () => {
    await endTurn(player, other);
    await expect(tribeList(player.page).getByRole("button", { pressed: true })).toHaveCount(0);
  });
});

test("a turn begins with a unit, leaves an open chat alone, and can be played with the keyboard alone", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(120_000);
  const [other, player] = await startWatchedMatch(browser, page, baseURL);
  const window = player.page;
  const message = window.getByRole("textbox", { name: "Message" });

  await test.step("the match's first turn begins with a unit, and so does the page opened again", async () => {
    await expectTurnToBeginWithAUnit(other);
    await checkScreen(other.page, testInfo, "turn-begins-with-a-unit");
    await other.page.reload();
    await expectTurnToBeginWithAUnit(other);
    await expect(tribeList(window).getByRole("button", { pressed: true })).toHaveCount(0);
  });
  await test.step("a player goes on typing in the chat when their turn begins", async () => {
    await window.getByRole("button", { name: "Chat", exact: true }).focus();
    await window.keyboard.press("Enter");
    await tabTo(window, message);
    await window.keyboard.type("Good ");
    await endTurn(other, player);
    await expectTurnToBeginWithAUnit(player);
    await window.keyboard.type("luck");
    await expect(message).toHaveValue("Good luck");
    await expect(message).toBeFocused();
    await window.keyboard.press("Escape");
    await expect(selectedTilePanel(window)).toBeVisible();
  });
  await test.step("a unit scouts by keyboard", async () => {
    await scoutByKeyboard(player);
    await expect(tilesToChoose(window).filter({ hasText: "Uncover" })).toHaveCount(0);
  });
  await test.step("another unit is selected and acts by keyboard", async () => {
    const before = latestViewIn(player.traffic);
    const forager = pieceThatCan(before, "forage");
    if (forager === undefined) {
      return;
    }
    const place = before.own.pieces.findIndex(({ id }) => id === forager.id);
    const entry = tribeList(window).getByRole("button").nth(place);
    await tabTo(window, entry);
    await selectByKeyboard(entry);
    await tabTo(window, window.getByRole("button", { name: /^Forage the land/u }));
    await window.keyboard.press("Enter");
    await expect
      .poll(() => latestViewIn(player.traffic).stateVersion)
      .toBeGreaterThan(before.stateVersion);
    if (latestViewIn(player.traffic).waitingChoice !== null) {
      await tabTo(window, window.getByRole("button", { name: /^Let the \w+ go$/u }));
      await window.keyboard.press("Enter");
      await expect.poll(() => latestViewIn(player.traffic).waitingChoice).toBeNull();
    }
  });
  await test.step("the turn ends by keyboard", async () => {
    await tabTo(window, window.getByRole("button", { name: "End turn" }));
    await window.keyboard.press("Enter");
    const yourTurn = other.page.getByText("Your turn", { exact: true });
    await expect
      .poll(async () => (await unitToLoseOn(window).isVisible()) || (await yourTurn.isVisible()))
      .toBe(true);
    if (await unitToLoseOn(window).isVisible()) {
      await loseFirstUnit(window);
    }
    await expectTurnToBeginWithAUnit(other);
    await expect(tribeList(window).getByRole("button", { pressed: true })).toHaveCount(0);
  });
});
