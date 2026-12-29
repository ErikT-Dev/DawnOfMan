import type { PaintedPlace } from "./PaintedPlace";

export const DOMESTICATION_PLACES = {
  alone: { right: 0, down: 0, size: 1 },
  besideASettlement: { right: 100, down: 72, size: 0.4 },
} as const satisfies Readonly<Record<string, PaintedPlace>>;
