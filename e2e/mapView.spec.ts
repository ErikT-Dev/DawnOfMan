import { expect, type Locator, type Page } from "@playwright/test";
import { inTurnOrder } from "./inTurnOrder";
import { ownBoard } from "./ownBoard";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { startMatch } from "./startMatch";
import { test } from "./test";

const PAN_BUTTONS = ["Pan up", "Pan left", "Pan right", "Pan down"] as const;
const STEADY_TRIES = 40;
const STEADY_WAIT_MS = 250;

function mapViewButtons(page: Page): Locator {
  return page.getByRole("group", { name: "Map view" });
}

async function mapPicture(page: Page): Promise<Buffer> {
  return page.locator("canvas").screenshot({ mask: [mapViewButtons(page)] });
}

async function steadyMapPicture(page: Page): Promise<Buffer> {
  await page.mouse.move(0, 0);
  let previous = await mapPicture(page);
  for (let tries = 0; tries < STEADY_TRIES; tries += 1) {
    await page.waitForTimeout(STEADY_WAIT_MS);
    const current = await mapPicture(page);
    if (current.equals(previous)) {
      return current;
    }
    previous = current;
  }
  throw new Error("the map never stopped changing");
}

async function pressAndExpectNewPicture(
  page: Page,
  button: string,
  before: Buffer,
): Promise<Buffer> {
  await mapViewButtons(page).getByRole("button", { name: button }).click();
  const after = await steadyMapPicture(page);
  expect(after.equals(before), `"${button}" changes the map`).toBe(false);
  return after;
}

async function expectCameraButtonsMoveTheMap(page: Page): Promise<void> {
  const whole = await steadyMapPicture(page);
  const zoomed = await pressAndExpectNewPicture(page, "Zoom in", whole);
  let picture = await pressAndExpectNewPicture(page, "Zoom in", zoomed);
  picture = await pressAndExpectNewPicture(page, "Zoom out", picture);
  for (const button of PAN_BUTTONS) {
    picture = await pressAndExpectNewPicture(page, button, picture);
  }
  await pressAndExpectNewPicture(page, "Show the whole island", picture);
  expect((await steadyMapPicture(page)).equals(whole), "the whole island again").toBe(true);
}

async function boardRows(panel: Locator): Promise<Readonly<Record<string, string>>> {
  return panel
    .getByLabel("Hex board")
    .evaluate((board) =>
      Object.fromEntries(
        [...board.querySelectorAll("div")].map((row) => [
          row.querySelector("dt")?.textContent ?? "",
          row.querySelector("dd")?.textContent ?? "",
        ]),
      ),
    );
}

async function expectBoardsOnTheMapMatchTheSelectedHex(page: Page): Promise<void> {
  await page
    .getByRole("list", { name: "Your units", exact: true })
    .getByRole("button")
    .first()
    .click();
  const panel = page.getByRole("region", { name: /^Hex \d+, / });
  const hexName = (await panel.getByRole("heading", { level: 2 }).innerText()).trim();
  const rows = await boardRows(panel);
  const forage = rows["Forage type"] === "None" ? "nothing" : (rows["Forage type"] ?? "");
  const gives = rows["Foraging gives"] ?? "";
  const picture = panel.getByRole("img", { name: hexName });
  const pictureName = (await picture.getAttribute("alt")) ?? "";
  expect(pictureName).toContain(
    `${hexName}: ${rows["Food or extra type"] ?? ""}, forage ${forage}`,
  );
  for (const amount of gives === "Nothing" ? ["nothing"] : gives.split(", ")) {
    expect(pictureName).toContain(amount);
  }
  await expect(
    page
      .getByRole("list", { name: "Boards on the map" })
      .getByRole("listitem")
      .filter({ hasText: `${hexName}:` }),
  ).toHaveText(`${pictureName}; selected`);
}

test("the map's boards, camera buttons and the Learnings read the same as the panels", async ({
  page,
  browser,
  baseURL,
}) => {
  test.setTimeout(120_000);
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await startMatch(ann, bob);
  const [first] = await inTurnOrder(ann, bob);
  await expect(ownBoard(first.page).getByRole("region", { name: "Learnings" })).toContainText(
    "Nothing learned for good yet.",
  );
  await expectCameraButtonsMoveTheMap(first.page);
  await expectBoardsOnTheMapMatchTheSelectedHex(first.page);
});
