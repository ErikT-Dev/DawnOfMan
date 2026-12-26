import type { Page } from "@playwright/test";
import { mapViewButtons } from "./mapViewButtons";

const STEPS_FROM_THE_CLOSEST_ZOOM = 7;

export async function showWholeFog(page: Page): Promise<void> {
  const zoomOut = mapViewButtons(page).getByRole("button", { name: "Zoom out" });
  for (let step = 0; step < STEPS_FROM_THE_CLOSEST_ZOOM; step += 1) {
    await zoomOut.click();
  }
}
