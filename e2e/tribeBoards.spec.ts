import { expect, type Page } from "@playwright/test";
import { REASON_TEXTS } from "../src/client/REASON_TEXTS";
import { checkScreen } from "./checkScreen";
import { endTurn } from "./endTurn";
import { inTurnOrder } from "./inTurnOrder";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { startMatch } from "./startMatch";
import { test } from "./test";

const END_TURNS_UNTIL_HEALTH_IS_0 = 3;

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

  await test.step("the first player turns Influence into craft and is refused a box", async () => {
    await first.page
      .getByRole("region", { name: "Your board" })
      .getByRole("button", { name: "Turn 1 Influence into craft" })
      .click();
    await expect(tracksOf(first.page, "Your board")).toContainText("Influence0 of 1");
    await expect(tracksOf(first.page, "Your board")).toContainText("Craft1");
    await first.page.getByRole("button", { name: "Spend 1 experience" }).click();
    await expect(first.page.getByRole("alert")).toHaveText(REASON_TEXTS.cannot_pay);
    await checkScreen(first.page, testInfo, "own-board");
    await first.page.getByRole("button", { name: "Dismiss" }).click();
  });

  await test.step("the second player opens the first player's board", async () => {
    await second.page
      .getByRole("button", { name: new RegExp(`^${first.username}, `, "u") })
      .click();
    const boardName = `${first.username}'s board`;
    await expect(tracksOf(second.page, boardName)).toContainText("Craft1");
    await expect(
      second.page.getByRole("region", { name: boardName }).getByRole("button"),
    ).toHaveCount(0);
    await checkScreen(second.page, testInfo, "other-board");
  });

  await test.step("the tribes starve until the first player's Health reaches 0", async () => {
    for (let turn = 1; turn < END_TURNS_UNTIL_HEALTH_IS_0; turn += 1) {
      await endTurn(first, second);
      await endTurn(second, first);
    }
    await first.page.getByRole("button", { name: "End turn" }).click();
    await expect(first.page.getByRole("heading", { name: "Choose a unit to lose" })).toBeVisible();
    await expect(
      second.page.getByText(`${first.username}'s Health reached 0`, { exact: false }),
    ).toBeVisible();
    await checkScreen(first.page, testInfo, "unit-to-lose");
    await checkScreen(second.page, testInfo, "unit-to-lose-other-player");
  });

  await test.step("the first player loses the unit chosen and the next turn begins", async () => {
    await first.page
      .getByRole("list", { name: "Units to lose" })
      .getByRole("button")
      .first()
      .click();
    await expect(second.page.getByText("Your turn")).toBeVisible();
    const board = first.page.getByRole("region", { name: "Your board" });
    await expect(board.getByRole("list", { name: "Units" }).getByRole("listitem")).toHaveCount(1);
    await expect(board.getByLabel("Tracks")).toContainText("Health6 of 8");
  });
});
