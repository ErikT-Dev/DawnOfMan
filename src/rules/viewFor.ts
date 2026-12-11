import type { PlayerView } from "../shared/PlayerView";
import type { Seat } from "../shared/Seat";
import type { GameState } from "./GameState";

export function viewFor(state: GameState, seat: Seat, stateVersion: number): PlayerView {
  return {
    seat,
    stateVersion,
    round: state.round,
    turn: state.turn,
    hexes: state.hexes
      .filter((hex) => hex.isFaceUp)
      .map((hex) => ({ at: hex.at, hex: hex.hex, land: hex.land })),
    tribes: state.tribes.map((tribe) => ({
      seat: tribe.seat,
      action: tribe.action,
      units: tribe.units.map((unit) => ({ kind: unit.kind, at: unit.at, movesUsed: unit.movesUsed })),
    })),
  };
}
