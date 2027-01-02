import type { Page } from "@playwright/test";
import { boxOf } from "./boxOf";

export async function clickMiddleOfMap(page: Page): Promise<void> {
  const left = await boxOf(page.getByRole("region", { name: "Tribes" }));
  const right = await boxOf(page.getByRole("complementary", { name: "Tribes and actions" }));
  const bottom = await boxOf(page.getByRole("region", { name: "Selected unit and turn" }));
  await page.mouse.click((left.x + left.width + right.x) / 2, (right.y + bottom.y) / 2);
}
