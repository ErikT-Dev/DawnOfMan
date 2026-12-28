import type { HexKey } from "../../shared/HexKey";
import { hexCentre } from "../hexCentre";
import { hexNeighbours } from "../hexNeighbours";
import { FOG_AREA } from "./FOG_AREA";
import { FOG_MASK_REACH } from "./FOG_MASK_REACH";
import { FOG_MASK_SIZE } from "./FOG_MASK_SIZE";
import { hexAtPoint } from "./hexAtPoint";

type Dot = { readonly x: number; readonly z: number; readonly at: HexKey };

type Surroundings = {
  readonly isCovered: boolean;
  readonly acrossTheEdge: ReadonlyArray<readonly [number, number]>;
};

const FULL = 255;
const HALF_HEX_WIDTH = Math.sqrt(3) / 2;

function pointOf(place: number, length: number): number {
  return ((place + 0.5) / FOG_MASK_SIZE - 0.5) * length;
}

const DOTS: ReadonlyArray<Dot> = Array.from(Array(FOG_MASK_SIZE ** 2).keys(), (index) => {
  const x = pointOf(index % FOG_MASK_SIZE, FOG_AREA.width);
  const z = pointOf(Math.floor(index / FOG_MASK_SIZE), FOG_AREA.height);
  return { x, z, at: hexAtPoint(x, z) };
});

const DOT_HEXES = [...new Set(DOTS.map(({ at }) => at))];

function distanceOutsideHex(x: number, z: number): number {
  const across = Math.abs(x);
  const down = Math.abs(z);
  return Math.max(across, across / 2 + down * HALF_HEX_WIDTH) - HALF_HEX_WIDTH;
}

export function fogMaskOf(covered: ReadonlyArray<string>): Uint8Array<ArrayBuffer> {
  const isCovered = new Set<string>(covered);
  const surroundings = new Map<HexKey, Surroundings>(
    DOT_HEXES.map((at) => [
      at,
      {
        isCovered: isCovered.has(at),
        acrossTheEdge: hexNeighbours(at)
          .filter((neighbour) => isCovered.has(neighbour) !== isCovered.has(at))
          .map(hexCentre),
      },
    ]),
  );
  return Uint8Array.from(DOTS, ({ x, z, at }) => {
    const around = surroundings.get(at);
    if (around === undefined) {
      return 0;
    }
    const toTheEdge = around.acrossTheEdge.reduce(
      (nearest, [hexX, hexZ]) => Math.min(nearest, distanceOutsideHex(x - hexX, z - hexZ)),
      FOG_MASK_REACH,
    );
    const inside = around.isCovered ? toTheEdge : -toTheEdge;
    return Math.round(FULL * (0.5 + inside / (2 * FOG_MASK_REACH)));
  });
}
