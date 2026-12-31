import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { EASY_GOING_HINT } from "./EASY_GOING_HINT";
import { goldTile } from "./goldTile";
import { myUnits } from "./myUnits";
import type { TileChoice } from "./TileChoice";
import type { TileToChoose } from "./TileToChoose";
import { unitTilesAt } from "./unitTilesAt";

function moveTile(view: PlayerView, from: HexKey, to: HexKey): TileToChoose {
  const intent: GameIntent = { type: "move", from, to };
  const isFree = view.own.eventHints.freeMoves.some((move) => move.from === from && move.to === to);
  return isFree
    ? { ...goldTile(to, { label: "Move (free)", action: null }, intent), hint: EASY_GOING_HINT }
    : goldTile(to, { label: "Move", action: null }, intent);
}

export function moveChoiceOf(view: PlayerView, from: HexKey | null): TileChoice | null {
  const unit = myUnits(view).find((candidate) => candidate.at === from);
  const places = unit === undefined ? [] : (unitTilesAt(view, unit.at)?.move ?? []);
  if (unit === undefined || places.length === 0) {
    return null;
  }
  return {
    id: `move ${unit.at}`,
    sentence: `Click a glowing tile to move your ${unit.kind} there.`,
    tiles: places.map((to) => moveTile(view, unit.at, to)),
    closedTiles: [],
  };
}
