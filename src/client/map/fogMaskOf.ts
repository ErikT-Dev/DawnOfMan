import { FOG_AREA } from "./FOG_AREA";
import { FOG_MASK_SIZE } from "./FOG_MASK_SIZE";
import { hexAtPoint } from "./hexAtPoint";

const FULL = 255;
const SOFT_EDGE: ReadonlyArray<number> = [-2, -1, 0, 1, 2];
const SOFTENINGS = [1, FOG_MASK_SIZE, 1, FOG_MASK_SIZE] as const;

function pointOf(place: number, length: number): number {
  return ((place + 0.5) / FOG_MASK_SIZE - 0.5) * length;
}

const HEX_PER_DOT = Array.from(Array(FOG_MASK_SIZE ** 2).keys(), (index) =>
  hexAtPoint(
    pointOf(index % FOG_MASK_SIZE, FOG_AREA.width),
    pointOf(Math.floor(index / FOG_MASK_SIZE), FOG_AREA.height),
  ),
);

function softened(dots: Uint8Array<ArrayBuffer>, step: number): Uint8Array<ArrayBuffer> {
  return Uint8Array.from(
    dots.keys(),
    (index) =>
      SOFT_EDGE.reduce((sum, away) => sum + (dots[index + away * step] ?? 0), 0) / SOFT_EDGE.length,
  );
}

export function fogMaskOf(fogged: ReadonlyArray<string>): Uint8Array<ArrayBuffer> {
  const isFogged = new Set<string>(fogged);
  const sharp = Uint8Array.from(HEX_PER_DOT, (at) => (isFogged.has(at) ? FULL : 0));
  return SOFTENINGS.reduce<Uint8Array<ArrayBuffer>>(softened, sharp);
}
