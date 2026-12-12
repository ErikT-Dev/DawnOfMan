import type { PlayerView } from "../../shared/PlayerView";

export function sampleView(stateVersion: number): PlayerView {
  return {
    seat: 1,
    stateVersion,
    round: 1,
    turn: 1,
    hexes: [
      { at: "0,0", hex: 2, land: "Forest" },
      { at: "1,0", hex: 12, land: "Meadows" },
    ],
    tribes: [
      { seat: 1, action: 2, units: [{ kind: "Human", at: "0,0", movesUsed: 0 }] },
      { seat: 2, action: 2, units: [] },
    ],
  };
}
