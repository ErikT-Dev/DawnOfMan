import { BOARD_HEIGHT } from "./BOARD_SIZE";
import { EVENT_BORDER_HEIGHT } from "./EVENT_BORDER_HEIGHT";
import type { HexBoard } from "./HexBoard";

export function heightOfBoard({ eventSpot }: HexBoard): number {
  return eventSpot === null ? BOARD_HEIGHT : BOARD_HEIGHT + EVENT_BORDER_HEIGHT;
}
