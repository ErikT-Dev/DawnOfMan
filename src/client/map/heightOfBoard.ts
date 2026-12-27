import { BOARD_HEIGHT } from "./BOARD_SIZE";
import { EVENT_BORDER_HEIGHT } from "./EVENT_BORDER_HEIGHT";
import type { HexBoard } from "./HexBoard";

export function heightOfBoard({ eventSpots }: HexBoard): number {
  return eventSpots.length === 0 ? BOARD_HEIGHT : BOARD_HEIGHT + EVENT_BORDER_HEIGHT;
}
