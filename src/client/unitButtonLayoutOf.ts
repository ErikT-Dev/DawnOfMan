import type { HexKey } from "../shared/HexKey";
import { hexNeighbours } from "./hexNeighbours";
import { TILE_SIDES } from "./map/TILE_SIDES";
import type { TilePlace } from "./TilePlace";
import type { UnitButtonLayout } from "./UnitButtonLayout";
import type { UnitMapButton } from "./UnitMapButton";

const SMALLEST_RADIUS_SIDE_BY_SIDE = 74;

export function unitButtonLayoutOf(
  buttons: ReadonlyArray<UnitMapButton>,
  markedTiles: ReadonlyArray<HexKey>,
  placeOf: (at: HexKey) => TilePlace,
): UnitButtonLayout {
  const withExtra = buttons.find(({ hint }) => hint !== null);
  if (withExtra === undefined) {
    return "side_by_side";
  }
  const { unit } = withExtra;
  const tileAtTheLeft = hexNeighbours(unit)[TILE_SIDES.indexOf("west")];
  const isMarkInTheWay = tileAtTheLeft !== undefined && markedTiles.includes(tileAtTheLeft);
  return isMarkInTheWay || placeOf(unit).hexRadius < SMALLEST_RADIUS_SIDE_BY_SIDE
    ? "stacked"
    : "side_by_side_with_extra";
}
