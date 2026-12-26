import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { myUnits } from "./myUnits";
import type { TileChoice } from "./TileChoice";

export function moveChoiceOf(view: PlayerView, from: HexKey | null): TileChoice | null {
  const unit = myUnits(view).find((candidate) => candidate.at === from);
  const places = view.own.tileChoices.units.find((choices) => choices.unit === from)?.move ?? [];
  if (unit === undefined || places.length === 0) {
    return null;
  }
  return {
    id: `move ${unit.at}`,
    sentence: `Click a glowing tile to move your ${unit.kind} there.`,
    tiles: places.map((to) => ({
      at: to,
      label: "Move here",
      action: "Move",
      tone: "gold",
      intent: { type: "move", from: unit.at, to },
    })),
    closedTiles: [],
  };
}
