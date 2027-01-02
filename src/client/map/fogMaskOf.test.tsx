import { describe, expect, it } from "vitest";
import type { HexKey } from "../../shared/HexKey";
import { hexCentre } from "../hexCentre";
import { hexNeighbours } from "../hexNeighbours";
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

function isOnTheEdge(place: number): boolean {
  return place === 0 || place === FOG_MASK_SIZE - 1;
}

describe("fogMaskOf", () => {
  it("covers the middle of every named hex in full and of no other hex", () => {
    const open: ReadonlyArray<HexKey> = ["0,0", "7,-7", "-3,5"];
    const mask = fogMaskOf(FOG_HEXES.filter((at) => !open.includes(at)));
    const wrong = FOG_HEXES.filter((at) => coverOver(mask, at) !== (open.includes(at) ? 0 : 255));
    expect(wrong).toEqual([]);
  });

  it("leaves its edge empty so that what lies beyond it is never covered", () => {
    const withTheOutermostSea = [...FOG_HEXES, ...FOG_HEXES.flatMap((at) => hexNeighbours(at))];
    const mask = fogMaskOf(withTheOutermostSea);
    const edge = mask.filter(
      (...[, index]) =>
        isOnTheEdge(index % FOG_MASK_SIZE) || isOnTheEdge(Math.floor(index / FOG_MASK_SIZE)),
    );
    expect(Math.max(...edge)).toBe(0);
  });
});
