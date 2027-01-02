import type { Page } from "@playwright/test";
import { middleOf } from "./middleOf";

type Direction = { readonly across: -1 | 0 | 1; readonly down: -1 | 0 | 1 };

const SHARE_OF_THE_WINDOW_DRAGGED = 0.2;

export async function dragMap(
  page: Page,
  { across, down }: Direction,
  times: number,
): Promise<void> {
  const { x, y } = await middleOf(page.getByRole("img", { name: "Map of the island" }));
  const toX = x + 2 * x * SHARE_OF_THE_WINDOW_DRAGGED * across;
  const toY = y + 2 * y * SHARE_OF_THE_WINDOW_DRAGGED * down;
  for (let time = 0; time < times; time += 1) {
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(toX, toY, { steps: 3 });
    await page.mouse.up();
  }
  await page.evaluate(() => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  });
}
