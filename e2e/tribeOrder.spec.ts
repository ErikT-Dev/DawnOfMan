import { expect, type Locator, type Page } from "@playwright/test";
import { viewFor } from "../src/rules/viewFor";
import { checkScreen } from "./checkScreen";
import { islandWithPieces } from "./islandWithPieces";
import { ownPieceIds } from "./ownPieceIds";
import { sentIntents } from "./sentIntents";
import { showMadeUpView } from "./showMadeUpView";
import { startMatchOfTwo } from "./startMatchOfTwo";
import { steadyMapPicture } from "./steadyMapPicture";
import { test } from "./test";
import { tribeList } from "./tribeList";

const DRAGGED_TRIBES = [
  { name: "drag-4-units", units: 4, settlements: 3 },
  { name: "drag-many-settlements", units: 6, settlements: 24 },
] as const;

function entriesOf(page: Page): Locator {
  return tribeList(page).getByRole("button");
}

async function dragWithoutLettingGo(page: Page, from: Locator, to: Locator): Promise<void> {
  const start = await from.boundingBox();
  const end = await to.boundingBox();
  if (start === null || end === null) {
    throw new Error("an entry of the tribe is not on the screen");
  }
  await page.mouse.move(start.x + start.width / 2, start.y + start.height / 2);
  await page.mouse.down();
  await page.mouse.move(end.x + 4, end.y + end.height / 2, { steps: 8 });
}

async function movingParts(page: Page): Promise<number> {
  return tribeList(page).evaluate((list) => list.getAnimations({ subtree: true }).length);
}

test("the player orders their tribe by dragging and with the keyboard", async ({
  page,
  browser,
  baseURL,
}) => {
  test.setTimeout(120_000);
  const sent = sentIntents(page, "change_order");
  const ids = ownPieceIds(page);
  await startMatchOfTwo(browser, page, baseURL);
  await page.reload();
  const entries = entriesOf(page);
  await expect(entries.nth(1)).toBeVisible();
  const atFirst = ids();
  const last = atFirst.at(-1);
  expect(atFirst.length).toBeGreaterThan(1);

  const lastPressed = await entries.last().getAttribute("aria-pressed");
  await dragWithoutLettingGo(page, entries.last(), entries.first());
  expect(sent()).toEqual([]);
  await page.mouse.up();
  const lastFirst = [last, ...atFirst.slice(0, -1)];
  await expect.poll(ids).toEqual(lastFirst);
  expect(sent()).toMatchObject([{ order: lastFirst }]);
  await expect(tribeList(page).locator("[data-waiting=true]")).toHaveCount(0);
  expect(lastPressed).toBe("false");
  await expect(entries.first()).toHaveAttribute("aria-pressed", "false");

  await page.reload();
  await expect(entries.first()).toBeVisible();
  expect(ids()).toEqual(lastFirst);

  await entries.first().focus();
  await page.keyboard.down("Shift");
  for (let step = 1; step < atFirst.length; step += 1) {
    await page.keyboard.press("ArrowRight");
    await expect(entries.nth(step)).toBeFocused();
  }
  const end = `is now ${String(atFirst.length)} of ${String(atFirst.length)}.`;
  await expect(page.getByText(end)).toBeAttached();
  expect(sent()).toHaveLength(1);
  await page.keyboard.up("Shift");
  await expect.poll(ids).toEqual(atFirst);
  expect(sent()).toHaveLength(2);
});

test("a dragged entry is lifted and shows where it lands", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(180_000);
  const sent = sentIntents(page, "change_order");
  await startMatchOfTwo(browser, page, baseURL);
  for (const { name, units, settlements } of DRAGGED_TRIBES) {
    await test.step(name, async () => {
      const state = islandWithPieces({ units, settlements });
      await showMadeUpView(page, viewFor(state, state.turn, 0));
      const entries = entriesOf(page);
      await expect(entries).toHaveCount(units + settlements);
      await steadyMapPicture(page);
      await dragWithoutLettingGo(page, entries.nth(3), entries.nth(1));
      await expect(entries.nth(1)).toHaveAccessibleName(/^2, Warrior in /u);
      expect(await movingParts(page)).toBe(0);
      await checkScreen(page, testInfo, name);
      await page.keyboard.press("Escape");
      await page.mouse.up();
      await expect(entries.nth(3)).toHaveAccessibleName(/^4, Warrior in /u);
    });
  }
  await test.step("the others slide only for a player who has not asked for less motion", async () => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await dragWithoutLettingGo(page, entriesOf(page).nth(3), entriesOf(page).nth(1));
    expect(await movingParts(page)).toBeGreaterThan(0);
    await page.keyboard.press("Escape");
    await page.mouse.up();
  });
  expect(sent()).toEqual([]);
});
