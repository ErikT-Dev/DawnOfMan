import { BufferGeometry, Float32BufferAttribute } from "three";
import { CAMERA_TILT } from "../CAMERA_TILT";
import { PAINTER_UNIT } from "./PAINTER_UNIT";
import type { PaintingFrame } from "./PaintingFrame";
import type { PaintingOutline } from "./PaintingOutline";

const UNIT_DOWN = PAINTER_UNIT / Math.cos(CAMERA_TILT);

function trianglesFromTheFirstCorner(corners: number): number[] {
  return Array.from({ length: corners - 2 }, (...[, index]) => [0, index + 1, index + 2]).flat();
}

export function paintingGeometry(frame: PaintingFrame, outline: PaintingOutline): BufferGeometry {
  const { width, height, pointX, pointY } = frame;
  const places = outline.flatMap(([right, down]) => [right * PAINTER_UNIT, 0, down * UNIT_DOWN]);
  const pictures = outline.flatMap(([right, down]) => [
    (right + pointX) / width,
    1 - (down + pointY) / height,
  ]);
  return new BufferGeometry()
    .setAttribute("position", new Float32BufferAttribute(places, 3))
    .setAttribute("uv", new Float32BufferAttribute(pictures, 2))
    .setIndex(trianglesFromTheFirstCorner(outline.length));
}
