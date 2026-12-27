import { PIECE_RENDER_ORDER } from "../PIECE_RENDER_ORDER";

export const EVENT_RENDER_ORDERS = {
  shadow: 0.28,
  stormFloor: 0.3,
  glow: 0.32,
  stormClouds: 0.36,
  behindPieces: PIECE_RENDER_ORDER - 0.05,
  inFrontOfPieces: PIECE_RENDER_ORDER + 0.1,
} as const;
