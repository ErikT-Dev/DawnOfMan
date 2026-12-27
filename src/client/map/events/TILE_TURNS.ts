import { CAMERA_TILT } from "../CAMERA_TILT";

export const TILE_TURNS = {
  flat: -Math.PI / 2,
  facingCamera: CAMERA_TILT - Math.PI / 2,
} as const;
