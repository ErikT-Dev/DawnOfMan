import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { faceDownNeighbours } from "./faceDownNeighbours";
import type { ScoutStep } from "./ScoutStep";

export function nextScoutStep(view: PlayerView, scoutFrom: HexKey | null): ScoutStep | null {
  const { scouting } = view.own;
  if (scouting !== null) {
    const { unit, opened, canUncover, canEnter } = scouting;
    return canUncover.length > 0
      ? { kind: "next_hex", unit, opened, hexes: canUncover }
      : { kind: "move_onto", unit, opened, hexes: canEnter };
  }
  return scoutFrom === null
    ? null
    : {
        kind: "first_hex",
        unit: scoutFrom,
        opened: [],
        hexes: faceDownNeighbours(view, scoutFrom),
      };
}
