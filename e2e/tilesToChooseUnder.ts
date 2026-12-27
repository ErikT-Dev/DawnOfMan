import type { Locator, Page } from "@playwright/test";
import { tilesToChoose } from "./tilesToChoose";

export async function tilesToChooseUnder(page: Page, card: Locator): Promise<number> {
  const covered = await card.boundingBox();
  const labels = await tilesToChoose(page).all();
  const boxes = await Promise.all(labels.map((label) => label.boundingBox()));
  const lowest = (covered?.y ?? 0) + (covered?.height ?? 0);
  return boxes.filter((box) => box === null || box.y < lowest).length;
}
