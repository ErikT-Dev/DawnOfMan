import { expect } from "@playwright/test";
import { checkScreen } from "./checkScreen";
import { inTurnOrder } from "./inTurnOrder";
import { ownBoard } from "./ownBoard";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { startMatch } from "./startMatch";
import { test } from "./test";

test("a player adopts a tradition from the Traditions window", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(120_000);
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await startMatch(ann, bob);
  const [first] = await inTurnOrder(ann, bob);
  await first.page.getByRole("button", { name: "Traditions" }).click();
  const traditions = first.page.getByRole("region", { name: "Traditions and spirit guidance" });
  await traditions.getByRole("button", { name: "Adopt Better storage" }).click();
  await expect(
    traditions.getByRole("list", { name: "Traditions" }).getByRole("listitem").nth(1),
  ).toContainText("Adopted 1 of 3 times");
  await expect(ownBoard(first.page).getByLabel("Tracks")).toContainText("TraditionsBetter storage");
  await checkScreen(first.page, testInfo, "traditions");
});
