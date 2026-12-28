import type { Locator } from "@playwright/test";
import { middleOf } from "./middleOf";
import type { ScreenPlace } from "./ScreenPlace";

const LABEL_HEIGHTS_TO_THE_BOARD = 1.6;

export async function tileBelow(label: Locator): Promise<ScreenPlace> {
  const box = await label.boundingBox();
  const { x, y } = await middleOf(label);
  return { x, y: y + (box?.height ?? 0) * LABEL_HEIGHTS_TO_THE_BOARD };
}
