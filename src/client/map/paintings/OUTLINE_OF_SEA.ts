import { CAMERA_TILT } from "../CAMERA_TILT";
import type { PaintingOutline } from "./PaintingOutline";

const REACH = 168 / Math.cos(Math.PI / 6);

export const OUTLINE_OF_SEA: PaintingOutline = [-90, -150, 150, 90, 30, -30].map((degrees) => {
  const angle = (degrees * Math.PI) / 180;
  return [REACH * Math.cos(angle), REACH * Math.sin(angle) * Math.cos(CAMERA_TILT)] as const;
});
