import { expect, type Page } from "@playwright/test";
import { REASON_TEXTS } from "../src/client/REASON_TEXTS";
import { checkScreen } from "./checkScreen";
import { endTurnsUntilHealthIs0 } from "./endTurnsUntilHealthIs0";
import { inTurnOrder } from "./inTurnOrder";
import { loseFirstUnit } from "./loseFirstUnit";
import { ownBoard } from "./ownBoard";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { startMatch } from "./startMatch";
import { test } from "./test";

function tracksOf(page: Page, boardName: string): ReturnType<Page["getByLabel"]> {
  return page.getByRole("region", { name: boardName }).getByLabel("Tracks");
}

test("players act on their boards, see each other's, and lose a unit at Health 0", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(180_000);
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await startMatch(ann, bob);
  const [first, second] = await inTurnOrder(ann, bob);

  await test.step("the first player turns Influence into craft, and the second is refused", async () => {
    await first.page
      .getByRole("region", { name: "Your board" })
      .getByRole("button", { name: "1 Influence: +1 craft" })
      .click();
    await expect(tracksOf(first.page, "Your board")).toContainText("Influence0 of 1");
    await expect(tracksOf(first.page, "Your board")).toContainText("Craft1");
    await expect(first.page.getByRole("button", { name: "1 Influence: +1 craft" })).toHaveCount(0);
    await second.page.getByRole("button", { name: "1 Influence: +1 craft" }).click();
    await expect(second.page.getByRole("alert")).toHaveText(REASON_TEXTS.not_your_turn);
    await checkScreen(second.page, testInfo, "own-board");
    await second.page.getByRole("button", { name: "Dismiss" }).click();
  });

  await test.step("the second player opens the first player's board", async () => {
    const boardName = `${first.username}'s board`;
    await second.page.getByRole("button", { name: boardName }).click();
    await expect(tracksOf(second.page, boardName)).toContainText("Craft1");
    await expect(
      second.page.getByRole("region", { name: boardName }).getByRole("button"),
    ).toHaveText([/^Human in /u, /^Human in /u]);
    await checkScreen(second.page, testInfo, "other-board");
  });

  await test.step("the tribes starve until the first player's Health reaches 0", async () => {
    await endTurnsUntilHealthIs0(first, second);
    await expect(ownBoard(first.page).getByLabel("Food and Health")).toContainText("Health6 of 8");
    await expect(
      second.page.getByText(`${first.username}'s Health reached 0`, { exact: false }),
    ).toBeVisible();
    await checkScreen(first.page, testInfo, "unit-to-lose");
    await checkScreen(second.page, testInfo, "unit-to-lose-other-player");
  });

  await test.step("the first player loses the unit chosen and the next turn begins", async () => {
    await loseFirstUnit(first.page);
    await expect(second.page.getByText("Your turn")).toBeVisible();
    const board = first.page.getByRole("region", { name: "Your board" });
    await expect(board.getByRole("list", { name: "Units" }).getByRole("listitem")).toHaveCount(1);
  });
});
