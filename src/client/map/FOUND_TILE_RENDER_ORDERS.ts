import { BOARD_RENDER_ORDER } from "./BOARD_RENDER_ORDER";

export const FOUND_TILE_RENDER_ORDERS = {
  shade: BOARD_RENDER_ORDER + 0.15,
  glow: BOARD_RENDER_ORDER + 0.18,
  edge: BOARD_RENDER_ORDER + 0.19,
} as const;
