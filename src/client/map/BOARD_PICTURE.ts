import { PAINTING_FRAMES } from "./paintings/PAINTING_FRAMES";
import { BOARD_HEIGHT, BOARD_WIDTH } from "./BOARD_SIZE";

const { width, height, pointX, pointY } = PAINTING_FRAMES.board;

export const BOARD_PICTURE = {
  width,
  height,
  left: BOARD_WIDTH / 2 - pointX,
  top: BOARD_HEIGHT / 2 - pointY,
} as const;
