import type { PaintingFrame } from "./PaintingFrame";
import type { PaintingLayer } from "./PaintingLayer";
import type { PaintingOutline } from "./PaintingOutline";

export type NamedPainting = {
  readonly name: string;
  readonly frame: PaintingFrame;
  readonly outline: PaintingOutline;
  readonly layer: PaintingLayer;
};
