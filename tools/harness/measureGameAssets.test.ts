import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, it } from "vitest";
import { measureGameAssets } from "./measureGameAssets.ts";

it("sums every file in all the folders in megabytes", () => {
  const folder = mkdtempSync(join(tmpdir(), "game-assets-"));
  mkdirSync(join(folder, "textures"));
  writeFileSync(join(folder, "whole-map.webp"), new Uint8Array(1_500_000));
  writeFileSync(join(folder, "textures", "sand.png"), new Uint8Array(250_000));
  const paintings = mkdtempSync(join(tmpdir(), "game-assets-"));
  writeFileSync(join(paintings, "forest-1.webp"), new Uint8Array(500_000));
  expect(measureGameAssets([folder, paintings])).toEqual([{ budget: "game-assets", value: 2.25 }]);
});

it("measures nothing in a missing folder as zero", () => {
  expect(measureGameAssets([join(tmpdir(), "no-such-paintings-folder")])).toEqual([
    { budget: "game-assets", value: 0 },
  ]);
});
