import { expect, type Page } from "@playwright/test";
import { boxOf } from "./boxOf";

const FROM_THE_PANELS = 20;

export async function clickBesideTheMap(page: Page): Promise<void> {
  const left = await boxOf(page.getByRole("region", { name: "Tribes" }));
  const right = await boxOf(page.getByRole("complementary", { name: "Tribes and actions" }));
  const x = left.x + left.width + FROM_THE_PANELS;
  const y = right.y + FROM_THE_PANELS;
  const hit = await page.evaluate(
    ([across, down]) => document.elementFromPoint(across, down)?.tagName,
    [x, y] as const,
  );
  expect(hit, "the click meets the fog and no panel").toBe("CANVAS");
  await page.mouse.click(x, y);
}
