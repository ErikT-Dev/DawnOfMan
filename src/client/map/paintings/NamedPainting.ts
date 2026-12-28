import type { PaintingFrame } from "./PaintingFrame";
import type { PaintingLayer } from "./PaintingLayer";

export type NamedPainting = {
  readonly name: string;
  readonly frame: PaintingFrame;
  readonly layer: PaintingLayer;
};
