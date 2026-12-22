import type { Page } from "@playwright/test";
import { mapViewButtons } from "./mapViewButtons";

const STEADY_TRIES = 40;
const STEADY_WAIT_MS = 250;

async function mapPicture(page: Page): Promise<Buffer> {
  return page.locator("canvas").screenshot({ mask: [mapViewButtons(page)] });
}

export async function steadyMapPicture(page: Page): Promise<Buffer> {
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
