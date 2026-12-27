import { hexNeighbours } from "./hexNeighbours";
import type { ScoutingChoice } from "./ScoutingChoice";
import { SENTENCE_HEIGHT } from "./SENTENCE_HEIGHT";
import type { TileChoice } from "./TileChoice";
import type { TilesInView } from "./TilesInView";

const STEPS_CARD_HEIGHT = 150;

export function tilesInViewOf(
  scouting: ScoutingChoice | null,
  asked: TileChoice | null,
): TilesInView | null {
  if (scouting !== null) {
    const { unit } = scouting;
    return {
      id: `scout ${unit}`,
      tiles: [unit, ...hexNeighbours(unit)],
      coveredHeight: STEPS_CARD_HEIGHT,
    };
  }
  return asked === null
    ? null
    : { id: asked.id, tiles: asked.tiles.map(({ at }) => at), coveredHeight: SENTENCE_HEIGHT };
}
