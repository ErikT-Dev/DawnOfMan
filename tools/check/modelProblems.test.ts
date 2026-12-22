import { readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";
import { MODELS_FOLDER } from "./MODELS_FOLDER.ts";
import { modelProblems } from "./modelProblems.ts";

it("finds no problem in the exported tiles", async () => {
  const bytes = new Uint8Array(readFileSync(join(MODELS_FOLDER, "tiles.glb")));
  expect(await modelProblems("tiles.glb", bytes)).toEqual([]);
});

it("reports a file that is not a glTF model", async () => {
  expect(await modelProblems("broken.glb", new Uint8Array([1, 2, 3]))).toEqual([
    "broken.glb: Invalid data: could not detect glTF format.",
  ]);
});

it("reports the errors the validator finds in a model", async () => {
  const bytes = new TextEncoder().encode('{"asset":{"version":"2.0"},"scene":3}');
  const problems = await modelProblems("unlinked.gltf", bytes);
  expect(problems.length).toBeGreaterThan(0);
  expect(problems.every((problem) => problem.startsWith("unlinked.gltf: error "))).toBe(true);
});
