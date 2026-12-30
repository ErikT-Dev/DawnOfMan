import { expect } from "@playwright/test";
import { checkScreen } from "./checkScreen";
import { inTurnOrder } from "./inTurnOrder";
import { ownBoard } from "./ownBoard";
import { partsWiderThanTheirPlace } from "./partsWiderThanTheirPlace";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { showMadeUpView } from "./showMadeUpView";
import { startMatch } from "./startMatch";
import { startMatchOfTwo } from "./startMatchOfTwo";
import { test } from "./test";
import { viewWithTraditions } from "./viewWithTraditions";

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
  const traditions = first.page.getByRole("dialog", { name: "Traditions" });
  await traditions.getByRole("button", { name: "Adopt Better storage" }).click();
  await expect(
    traditions.getByRole("list", { name: "Traditions" }).getByRole("listitem").nth(1),
  ).toContainText("1 of 3");
  await expect(ownBoard(first.page).getByLabel("Supplies and gains")).toContainText(
    "TraditionsBetter storage",
  );
  await checkScreen(first.page, testInfo, "traditions");
});

test("Traditions shows every text whole, also late in a match and above a refusal", async ({
  page,
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(120_000);
  await startMatchOfTwo(browser, page, baseURL);
  await showMadeUpView(page, viewWithTraditions());
  await page.getByRole("button", { name: "Traditions" }).click();
  const traditions = page.getByRole("dialog", { name: "Traditions" });
  await expect(traditions).toContainText("Home terrain: Mountain Belt");
  await expect(traditions).toContainText("Received: 1, 7, 10.");
  expect(await partsWiderThanTheirPlace(traditions)).toEqual([]);
  await checkScreen(page, testInfo, "traditions-late-in-a-match");
  await traditions.getByRole("button", { name: "Receive spirit guidance 5" }).click();
  await expect(traditions.getByRole("alert")).toBeInViewport({ ratio: 1 });
  expect(await partsWiderThanTheirPlace(traditions)).toEqual([]);
  await checkScreen(page, testInfo, "traditions-refused");
});
