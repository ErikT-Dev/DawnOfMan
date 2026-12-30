import type { PaintedPlace } from "./PaintedPlace";

export const PAINTED_PLACES = {
  wholeTile: { right: 0, down: 0, size: 1 },
  humanAlone: { right: -14, down: 26, size: 1 },
  humanBesideAnotherPiece: { right: -116, down: 66, size: 0.84 },
  groupAlone: { right: 0, down: 26, size: 1 },
  groupBesideAnotherPiece: { right: -92, down: 58, size: 0.72 },
} as const satisfies Readonly<Record<string, PaintedPlace>>;
