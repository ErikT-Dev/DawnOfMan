import { CAMERA_TILT } from "./CAMERA_TILT";
import type { ScreenOffset } from "./ScreenOffset";

export const TILE_HALF_SIZE: ScreenOffset = { x: Math.sqrt(3) / 2, y: Math.cos(CAMERA_TILT) };
