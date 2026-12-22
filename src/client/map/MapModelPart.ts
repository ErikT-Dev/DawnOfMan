import type { BufferGeometry, Material } from "three";

export type MapModelPart = {
  readonly geometry: BufferGeometry;
  readonly material: Material;
};
