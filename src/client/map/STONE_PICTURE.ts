import { PAINTING_FRAMES } from "./paintings/PAINTING_FRAMES";

const { width, height, pointX, pointY } = PAINTING_FRAMES.badge;

export const STONE_PICTURE = {
  left: -pointX,
  top: -pointY,
  width,
  height,
  pixelsPerUnit: 3,
} as const;
