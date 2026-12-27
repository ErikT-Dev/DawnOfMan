import { describe, expect, it } from "vitest";
import type { HexKey } from "../../shared/HexKey";
import { hexCentre } from "../hexCentre";
import { FOG_AREA } from "./FOG_AREA";
import { FOG_HEXES } from "./FOG_HEXES";
import { FOG_MASK_SIZE } from "./FOG_MASK_SIZE";
import { fogMaskOf } from "./fogMaskOf";

function coverOver(mask: Uint8Array, at: HexKey): number {
  const [x, z] = hexCentre(at);
  const column = Math.floor((x / FOG_AREA.width + 0.5) * FOG_MASK_SIZE);
  const row = Math.floor((z / FOG_AREA.height + 0.5) * FOG_MASK_SIZE);
  return mask[row * FOG_MASK_SIZE + column] ?? -1;
}

describe("fogMaskOf", () => {
  it("covers the middle of every fogged hex in full and of no other hex", () => {
    const open: ReadonlyArray<HexKey> = ["0,0", "7,-7", "-3,5"];
    const mask = fogMaskOf(FOG_HEXES.filter((at) => !open.includes(at)));
    const wrong = FOG_HEXES.filter((at) => coverOver(mask, at) !== (open.includes(at) ? 0 : 255));
    expect(wrong).toEqual([]);
  });

  it("leaves the edge of the drawing clear so the fog ends inside it", () => {
    const mask = fogMaskOf(FOG_HEXES);
    expect(Math.max(...mask.slice(0, FOG_MASK_SIZE), ...mask.slice(-FOG_MASK_SIZE))).toBe(0);
  });
});
