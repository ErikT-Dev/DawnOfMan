import { isDeepStrictEqual } from "node:util";
import type { RoomMatch } from "../../src/server/RoomMatch.ts";
import type { PlayerView } from "../../src/shared/PlayerView.ts";
import type { Seat } from "../../src/shared/Seat.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";

const ID = "views-show-open-information";

function openInformation(room: RoomMatch, seat: Seat, stateVersion: number): unknown {
  const { state } = room;
  const faceUp = state.hexes.filter(({ isFaceUp }) => isFaceUp);
  return {
    seat,
    stateVersion,
    round: state.round,
    turn: state.turn,
    hexes: faceUp.map(({ at, hex, land }) => ({ at, hex, land })),
    tribes: state.tribes.map(({ seat: owner, action, units }) => ({
      seat: owner,
      action,
      units: units.map(({ kind, at, movesUsed }) => ({ kind, at, movesUsed })),
    })),
  };
}

export function findViewProblems(
  room: RoomMatch,
  heldViews: ReadonlyMap<Seat, PlayerView>,
): ReadonlyArray<InvariantFinding> {
  return room.players.flatMap(({ seat, stateVersion }) => {
    const held = heldViews.get(seat);
    if (held === undefined) {
      return [{ id: ID, problem: `seat ${String(seat)} holds no view` }];
    }
    return isDeepStrictEqual(held, openInformation(room, seat, stateVersion))
      ? []
      : [{ id: ID, problem: `seat ${String(seat)}'s view differs from the match` }];
  });
}
