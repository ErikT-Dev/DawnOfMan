import { readdirSync } from "node:fs";
import { expect, it } from "vitest";
import { techFileName } from "../../src/shared/techFileName.ts";
import { readTechScenes } from "./readTechScenes.ts";
import { TECH_PICTURES_FOLDER } from "./TECH_PICTURES_FOLDER.ts";

const TECHS = readTechScenes()
  .map(({ tech }) => techFileName(tech))
  .sort();

function picturesIn(size: "small" | "large"): ReadonlyArray<string> {
  return readdirSync(`${TECH_PICTURES_FOLDER}/${size}`)
    .map((file) => file.replace(/\.webp$/u, ""))
    .sort();
}

it("gives every tech a picture name of its own", () => {
  expect(new Set(TECHS).size).toBe(TECHS.length);
});

it("has a small and a large picture of every tech and no picture of anything else", () => {
  expect(picturesIn("small")).toEqual(TECHS);
  expect(picturesIn("large")).toEqual(TECHS);
});
