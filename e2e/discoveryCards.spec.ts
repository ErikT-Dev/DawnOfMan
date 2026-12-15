import { expect } from "@playwright/test";
import { checkScreen } from "./checkScreen";
import { inTurnOrder } from "./inTurnOrder";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { startMatch } from "./startMatch";
import { takeAMasterCard } from "./takeAMasterCard";
import { test } from "./test";

test("a player takes a card from the row, discovers two of its techs and masters one", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(180_000);
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await startMatch(ann, bob);
  const players = await inTurnOrder(ann, bob);
  const master = await takeAMasterCard(players);
  expect(master).not.toBeNull();
  if (master !== null) {
    await checkScreen(master.page, testInfo, "card-mastered");
  }
});
