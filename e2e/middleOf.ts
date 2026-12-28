import type { Locator } from "@playwright/test";
import type { ScreenPlace } from "./ScreenPlace";

export async function middleOf(label: Locator): Promise<ScreenPlace> {
  const box = await label.boundingBox();
  if (box === null) {
    throw new Error("the tile has no label");
  }
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
}
