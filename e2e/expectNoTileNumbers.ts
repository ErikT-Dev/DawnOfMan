import { expect, type Page } from "@playwright/test";
import { shownTexts } from "./shownTexts";
import { tileNumbersIn } from "./tileNumbersIn";

const RULES_FIGURE_OF_AN_ESCAPE =
  "A Warrior attacks from hex A into hex D; the defender is pushed on in the same straight line, to hex 1 and then hex 2";

export async function expectNoTileNumbers(page: Page): Promise<void> {
  const texts = await shownTexts(page);
  expect(tileNumbersIn(texts.filter((text) => text !== RULES_FIGURE_OF_AN_ESCAPE))).toEqual([]);
}
