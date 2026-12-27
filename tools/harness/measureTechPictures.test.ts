import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, it } from "vitest";
import { measureTechPictures } from "./measureTechPictures.ts";

it("takes the largest small and the largest large picture", () => {
  const folder = mkdtempSync(join(tmpdir(), "tech-pictures-"));
  mkdirSync(join(folder, "small"));
  mkdirSync(join(folder, "large"));
  writeFileSync(join(folder, "small", "fire.webp"), new Uint8Array(4_000));
  writeFileSync(join(folder, "small", "grief.webp"), new Uint8Array(9_000));
  writeFileSync(join(folder, "large", "fire.webp"), new Uint8Array(96_000));
  writeFileSync(join(folder, "large", "grief.webp"), new Uint8Array(80_000));
  expect(measureTechPictures(folder)).toEqual([
    { budget: "tech-picture-small", value: 9 },
    { budget: "tech-picture-large", value: 96 },
  ]);
});
