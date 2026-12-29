import type { HexBoard } from "../HexBoard";
import { BOARD_EDGE_PAINTINGS } from "./BOARD_EDGE_PAINTINGS";
import { BOARD_EVENT_PAINTINGS } from "./BOARD_EVENT_PAINTINGS";
import { boardPaintingNameOf } from "./boardPaintingNameOf";

function edgesOf({ isHighlighted, hasFoodTypeTech }: HexBoard): ReadonlyArray<string> {
  if (isHighlighted) {
    return [
      hasFoodTypeTech ? BOARD_EDGE_PAINTINGS.selectedWithTech : BOARD_EDGE_PAINTINGS.selected,
    ];
  }
  return hasFoodTypeTech ? [BOARD_EDGE_PAINTINGS.tech] : [];
}

export function boardLayersOf(board: HexBoard): ReadonlyArray<string> {
  return [
    ...(board.eventSpot === null ? [] : [BOARD_EVENT_PAINTINGS[board.eventSpot]]),
    boardPaintingNameOf(board.occupant),
    ...edgesOf(board),
  ];
}
