import { expect, type Page } from "@playwright/test";
import { contrastBetween } from "../src/shared/contrastBetween";
import type { Colour } from "./Colour";
import { slatePatches } from "./slatePatches";
import { textsOnSlate } from "./textsOnSlate";

const LEAST_CONTRAST = 4.5;

function laidOver(under: Colour, over: Colour): Colour {
  const [red, green, blue, alpha] = over;
  const seen = 1 - alpha;
  return [
    red * alpha + under[0] * seen,
    green * alpha + under[1] * seen,
    blue * alpha + under[2] * seen,
    1,
  ];
}

function hexOf([red, green, blue]: Colour): string {
  const channels = [red, green, blue].map((channel) => Math.round(channel).toString(16));
  return `#${channels.map((channel) => channel.padStart(2, "0")).join("")}`;
}

export async function expectReadableOnSlate(page: Page): Promise<void> {
  const texts = await textsOnSlate(page);
  if (texts.length === 0) {
    return;
  }
  const patches = await slatePatches(page);
  const hardToRead = texts.flatMap(({ text, colour, layersOnSlate }) => {
    const contrasts = patches.map((patch) => {
      const ground = layersOnSlate.reduce(laidOver, patch);
      return contrastBetween(hexOf(laidOver(ground, colour)), hexOf(ground));
    });
    const worst = Math.min(...contrasts);
    return worst < LEAST_CONTRAST ? [`${text}: ${worst.toFixed(2)}`] : [];
  });
  expect([...new Set(hardToRead)]).toEqual([]);
}
