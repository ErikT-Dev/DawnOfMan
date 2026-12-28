import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, it } from "vitest";
import { measureHomePictures } from "./measureHomePictures.ts";

const FOLDER = mkdtempSync(join(tmpdir(), "home-pictures-"));

function pictureOf(name: string, bytes: number): string {
  const file = join(FOLDER, name);
  writeFileSync(file, new Uint8Array(bytes));
  return file;
}

it("counts the largest background with the hide, its edge and the painted font", () => {
  const backgrounds = [pictureOf("dawn.webp", 100_000), pictureOf("cave.webp", 150_000)];
  const panel = [pictureOf("hide.webp", 50_000), pictureOf("edge.webp", 36_000)];
  const font = pictureOf("painted.woff2", 12_000);
  expect(measureHomePictures({ backgrounds, panel, font })).toEqual({
    budget: "home-pictures",
    value: 248,
  });
});
