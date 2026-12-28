import { PlaneGeometry } from "three";
import { CAMERA_TILT } from "../CAMERA_TILT";
import { PAINTER_UNIT } from "./PAINTER_UNIT";
import type { PaintingFrame } from "./PaintingFrame";

const UNIT_DOWN = PAINTER_UNIT / Math.cos(CAMERA_TILT);

export function paintingGeometry(frame: PaintingFrame): PlaneGeometry {
  const { width, height, pointX, pointY } = frame;
  return new PlaneGeometry(width * PAINTER_UNIT, height * UNIT_DOWN)
    .rotateX(-Math.PI / 2)
    .translate((width / 2 - pointX) * PAINTER_UNIT, 0, (height / 2 - pointY) * UNIT_DOWN);
}
