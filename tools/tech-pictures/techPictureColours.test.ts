import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { techFileName } from "../../src/shared/techFileName.ts";
import { otherColoursIn } from "./otherColoursIn.ts";
import { readTechScenes } from "./readTechScenes.ts";
import { TECH_PICTURES_FOLDER } from "./TECH_PICTURES_FOLDER.ts";

const MOST_OTHER_COLOURS_PERCENT = 0.1;
const FIRST_BATCH = [1, 2, 3, 4, 5, 12, 25, 26];
const TO_REPAINT = readFileSync("tools/tech-pictures/pictures-to-repaint.txt", "utf8")
  .trimEnd()
  .split(/\r?\n/u);

async function techsInOtherColours(): Promise<ReadonlyArray<string>> {
  const measured = await Promise.all(
    readTechScenes().map(async ({ tech }) => ({
      tech,
      percent: await otherColoursIn(`${TECH_PICTURES_FOLDER}/small/${techFileName(tech)}.webp`),
    })),
  );
  return measured
    .filter(({ percent }) => percent > MOST_OTHER_COLOURS_PERCENT)
    .map(({ tech }) => tech);
}

it("finds other colours than cave paint only in the pictures still to repaint", async () => {
  expect(await techsInOtherColours()).toEqual(TO_REPAINT);
});

it("has no picture of the first batch to repaint", () => {
  const firstBatch = readTechScenes().filter(({ card }) => FIRST_BATCH.includes(card));
  expect(firstBatch.filter(({ tech }) => TO_REPAINT.includes(tech))).toEqual([]);
});
