import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, it } from "vitest";
import { measureMatchPictures } from "./measureMatchPictures.ts";

const FOLDER = mkdtempSync(join(tmpdir(), "match-pictures-"));

it("sums the pictures of a match in kilobytes", () => {
  const wall = join(FOLDER, "wall.webp");
  const slate = join(FOLDER, "slate.webp");
  writeFileSync(wall, new Uint8Array(250_000));
  writeFileSync(slate, new Uint8Array(50_400));
  expect(measureMatchPictures([wall, slate])).toEqual({ budget: "match-pictures", value: 300 });
});

it("fails when a picture of a match is missing", () => {
  expect(() => measureMatchPictures([join(FOLDER, "missing.webp")])).toThrow("ENOENT");
});
