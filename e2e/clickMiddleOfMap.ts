import type { Locator, Page } from "@playwright/test";

type Box = NonNullable<Awaited<ReturnType<Locator["boundingBox"]>>>;

async function boxOf(part: Locator): Promise<Box> {
  const box = await part.boundingBox();
  if (box === null) {
    throw new Error("a part of the game screen is not shown");
  }
  return box;
}

export async function clickMiddleOfMap(page: Page): Promise<void> {
  const left = await boxOf(page.getByRole("region", { name: "Tribes" }));
  const right = await boxOf(page.getByRole("complementary", { name: "Tribes and actions" }));
  const bottom = await boxOf(page.getByRole("region", { name: "Selected unit and turn" }));
  await page.mouse.click((left.x + left.width + right.x) / 2, (right.y + bottom.y) / 2);
}
