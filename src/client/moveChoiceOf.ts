import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { goldTile } from "./goldTile";
import { myUnits } from "./myUnits";
import type { TileChoice } from "./TileChoice";
import { unitTilesAt } from "./unitTilesAt";

export function moveChoiceOf(view: PlayerView, from: HexKey | null): TileChoice | null {
  const unit = myUnits(view).find((candidate) => candidate.at === from);
  const places = unit === undefined ? [] : (unitTilesAt(view, unit.at)?.move ?? []);
  if (unit === undefined || places.length === 0) {
    return null;
  }
  return {
    id: `move ${unit.at}`,
    sentence: `Click a glowing tile to move your ${unit.kind} there.`,
    tiles: places.map((to) =>
      goldTile(to, { label: "Move here", action: "Move" }, { type: "move", from: unit.at, to }),
    ),
    closedTiles: [],
  };
}
