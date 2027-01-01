import type { GameState } from "../src/rules/GameState";
import { withPiecesNumbered } from "../src/rules/withPiecesNumbered";
import { SETTLEMENT_LEVELS } from "../src/shared/SETTLEMENT_LEVELS";
import type { UnitKind } from "../src/shared/UnitKind";
import { partlyDiscoveredIsland } from "./partlyDiscoveredIsland";

const KINDS: ReadonlyArray<UnitKind> = ["Human", "Leader", "Human", "Warrior", "Human", "Warrior"];
const TAPPED_UNITS = [0, 1];

type PieceCounts = {
  readonly units: number;
  readonly settlements: number;
};

export function islandWithPieces(counts: PieceCounts): GameState {
  const shown = partlyDiscoveredIsland();
  const tiles = shown.hexes.filter(({ isFaceUp }) => isFaceUp).map(({ at }) => at);
  const units = tiles.slice(0, counts.units).map((at, index) => ({
    kind: KINDS[index] ?? "Human",
    at,
    movesUsed: 0,
    isTapped: TAPPED_UNITS.includes(index),
    isNew: false,
  }));
  const settlements = tiles
    .slice(counts.units, counts.units + counts.settlements)
    .map((at, index) => ({
      level: SETTLEMENT_LEVELS[index % SETTLEMENT_LEVELS.length] ?? "settlement",
      at,
    }));
  const tribes = shown.tribes.map((tribe) =>
    tribe.seat === shown.turn ? { ...tribe, ...withPiecesNumbered(units, settlements) } : tribe,
  );
  return { ...shown, tribes };
}
