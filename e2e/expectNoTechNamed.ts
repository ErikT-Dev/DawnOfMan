import { expect, type Page } from "@playwright/test";
import { shownTexts } from "./shownTexts";

const TECH = /\btechs?\b/iu;

export async function expectNoTechNamed(page: Page): Promise<void> {
  const texts = await shownTexts(page);
  expect(texts.filter((text) => TECH.test(text))).toEqual([]);
}
