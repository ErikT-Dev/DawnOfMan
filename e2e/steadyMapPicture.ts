import type { Locator, Page } from "@playwright/test";
import { liveTimeTexts } from "./liveTimeTexts";
import { mapViewButtons } from "./mapViewButtons";

const STEADY_TRIES = 40;
const STEADY_WAIT_MS = 250;

async function mapPicture(page: Page, covered: ReadonlyArray<Locator>): Promise<Buffer> {
  return page
    .getByRole("img", { name: "Map of the island" })
    .locator("canvas")
    .screenshot({ mask: [mapViewButtons(page), liveTimeTexts(page), ...covered] });
}

export async function steadyMapPicture(
  page: Page,
  covered: ReadonlyArray<Locator> = [],
): Promise<Buffer> {
  await page.mouse.move(0, 0);
  let previous = await mapPicture(page, covered);
  for (let tries = 0; tries < STEADY_TRIES; tries += 1) {
    await page.waitForTimeout(STEADY_WAIT_MS);
    const current = await mapPicture(page, covered);
    if (current.equals(previous)) {
      return current;
    }
    previous = current;
  }
  throw new Error("the map never stopped changing");
}
