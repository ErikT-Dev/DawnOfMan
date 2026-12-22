import { expect, type Locator, type Page } from "@playwright/test";
import { inTurnOrder } from "./inTurnOrder";
import { playerOn } from "./playerOn";
import { SCALED_CLOCK_SERVER } from "./SCALED_CLOCK_SERVER";
import { secondWindow } from "./secondWindow";
import { startMatch } from "./startMatch";
import { test } from "./test";

const BANK_AFTER_FIRST_TIME_OUT = "Time bank 0:38";
const FIRST_TURN_ENDS_WITHIN_MS = 30_000;
const TEST_TIME_MS = 120_000;
const BANK_TEXT = /^Time bank (?<minutes>\d+):(?<seconds>\d\d)$/u;

test.use({ baseURL: SCALED_CLOCK_SERVER.url });

function timeBankOf(page: Page, username: string): Locator {
  return page
    .getByRole("list", { name: "Tribes" })
    .getByRole("listitem")
    .filter({ hasText: username })
    .getByText(BANK_TEXT);
}

function turnEndsIn(page: Page): Locator {
  return page.getByText("Turn ends in", { exact: true }).locator("xpath=following-sibling::dd");
}

async function bankSecondsOf(bank: Locator): Promise<number> {
  const groups = BANK_TEXT.exec((await bank.textContent()) ?? "")?.groups;
  return Number(groups?.["minutes"]) * 60 + Number(groups?.["seconds"]);
}

test("a turn left alone ends by itself, the next turn starts and the time bank shrinks", async ({
  page,
  browser,
}) => {
  test.setTimeout(TEST_TIME_MS);
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, SCALED_CLOCK_SERVER.url), "Bob");
  await startMatch(ann, bob);
  const [first, second] = await inTurnOrder(ann, bob);
  const bankAtStart = await bankSecondsOf(timeBankOf(second.page, first.username));
  await expect(turnEndsIn(first.page)).toHaveText(/^0:\d\d$/u);

  await expect(second.page.getByText("Your turn")).toBeVisible({
    timeout: FIRST_TURN_ENDS_WITHIN_MS,
  });
  await expect(first.page.getByText(`${second.username}'s turn`)).toBeVisible();
  await expect(turnEndsIn(second.page)).toHaveText(/^0:\d\d$/u);
  for (const { page: window } of [first, second]) {
    await expect(timeBankOf(window, first.username)).toHaveText(BANK_AFTER_FIRST_TIME_OUT);
  }
  expect(await bankSecondsOf(timeBankOf(second.page, first.username))).toBeLessThan(bankAtStart);
});
