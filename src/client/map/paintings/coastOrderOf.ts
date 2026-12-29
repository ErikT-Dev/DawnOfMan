import type { CoastPiece } from "../CoastPiece";
import { TILE_SIDES } from "../TILE_SIDES";
import { PAINTING_RENDER_ORDERS } from "./PAINTING_RENDER_ORDERS";

const SIDE_STEP = 0.000001;

export function coastOrderOf({ layer, side }: CoastPiece): number {
  return PAINTING_RENDER_ORDERS[layer] + TILE_SIDES.indexOf(side) * SIDE_STEP;
}
