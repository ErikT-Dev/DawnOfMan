import type { BufferGeometry } from "three";

export type ShapePart = {
  readonly shape: BufferGeometry;
  readonly colour: string;
  readonly place: readonly [number, number, number];
  readonly turn: readonly [number, number, number];
  readonly size: readonly [number, number, number];
};
