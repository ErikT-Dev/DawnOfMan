import { expect, type Page } from "@playwright/test";
import { statTextParts } from "../src/client/icons/statTextParts";
import { textsWithoutIcon } from "./textsWithoutIcon";

export async function expectStatsWithIcons(page: Page): Promise<void> {
  const texts = await textsWithoutIcon(page);
  expect(texts.filter((text) => statTextParts(text).some(({ icon }) => icon !== null))).toEqual([]);
}
