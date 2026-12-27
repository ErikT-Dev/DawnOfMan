import { expect, it } from "vitest";
import { techFileName } from "../../src/shared/techFileName.ts";
import { otherColoursIn } from "./otherColoursIn.ts";
import { readTechScenes } from "./readTechScenes.ts";
import { TECH_PICTURES_FOLDER } from "./TECH_PICTURES_FOLDER.ts";

const MOST_OTHER_COLOURS_PERCENT = 0.1;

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

it("finds only the colours of cave paint in every tech picture", async () => {
  expect(await techsInOtherColours()).toEqual([]);
});
