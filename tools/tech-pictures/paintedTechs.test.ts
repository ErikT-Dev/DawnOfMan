import { readdirSync, readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { techFileName } from "../../src/shared/techFileName.ts";
import { readTechScenes } from "./readTechScenes.ts";
import { TECH_PICTURES_FOLDER } from "./TECH_PICTURES_FOLDER.ts";

function picturesIn(size: "small" | "large"): ReadonlyArray<string> {
  return readdirSync(`${TECH_PICTURES_FOLDER}/${size}`)
    .map((file) => file.replace(/\.webp$/u, ""))
    .sort();
}

it("lists for the game exactly the techs that have a small and a large picture", () => {
  const listed: unknown = JSON.parse(readFileSync("src/client/paintedTechs.json", "utf8"));
  expect(listed).toEqual(picturesIn("small"));
  expect(listed).toEqual(picturesIn("large"));
});

it("has no picture that belongs to no tech", () => {
  const techs = readTechScenes().map(({ tech }) => techFileName(tech));
  expect(new Set(techs).size).toBe(techs.length);
  expect(picturesIn("small").filter((picture) => !techs.includes(picture))).toEqual([]);
});
