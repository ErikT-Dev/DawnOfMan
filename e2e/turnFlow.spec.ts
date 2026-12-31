import { expect, type Page } from "@playwright/test";
import type { OwnPiece } from "../src/shared/OwnPiece";
import type { PlayerView } from "../src/shared/PlayerView";
import type { UnitActionType } from "../src/shared/UnitActionType";
import { checkScreen } from "./checkScreen";
import { endTurn } from "./endTurn";
import { inTurnOrder } from "./inTurnOrder";
import { latestViewIn } from "./latestViewIn";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { selectInList } from "./selectInList";
import { startMatch } from "./startMatch";
import { test } from "./test";
import { tilesToChoose } from "./tilesToChoose";
import { tribeList } from "./tribeList";
import type { WatchedPlayer } from "./WatchedPlayer";
import { WorkerTraffic } from "./WorkerTraffic";

function watched(page: Page, name: string): WatchedPlayer {
  return { ...playerOn(page, name), traffic: new WorkerTraffic(page) };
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
  const ann = watched(page, "Ann");
  const bob = watched(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await startMatch(ann, bob);
  const [first] = await inTurnOrder(ann, bob);
  const player = first.page === ann.page ? ann : bob;
  const other = player === ann ? bob : ann;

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
