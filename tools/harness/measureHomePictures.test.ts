import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, it } from "vitest";
import { measureHomePictures } from "./measureHomePictures.ts";

const FOLDER = mkdtempSync(join(tmpdir(), "home-pictures-"));

function fileOf(name: string, bytes: number): string {
  const file = join(FOLDER, name);
  writeFileSync(file, new Uint8Array(bytes));
  return file;
}

it("sums the cave wall, the hide and the painted font in kilobytes", () => {
  const files = [
    fileOf("wall.webp", 150_000),
    fileOf("hide.webp", 50_000),
    fileOf("painted.woff2", 12_400),
  ];
  expect(measureHomePictures(files)).toEqual({ budget: "home-pictures", value: 212 });
});

it("fails when a picture of the lobby is missing", () => {
  expect(() => measureHomePictures([join(FOLDER, "missing.webp")])).toThrow("ENOENT");
});
