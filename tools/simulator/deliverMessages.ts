import type { RoomMatch } from "../../src/server/RoomMatch.ts";
import type { Seat } from "../../src/shared/Seat.ts";
import type { ServerMessage } from "../../src/shared/ServerMessage.ts";
import { findLeaks } from "./findLeaks.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";
import type { SimulationRun } from "./SimulationRun.ts";
import { tokenOfSeat } from "./tokenOfSeat.ts";

type Delivery = {
  readonly seat: Seat;
  readonly message: ServerMessage;
};

export function deliverMessages(
  run: SimulationRun,
  room: RoomMatch,
  deliveries: ReadonlyArray<Delivery>,
): ReadonlyArray<InvariantFinding> {
  return deliveries.flatMap(({ seat, message }) => {
    if (message.type === "view") {
      run.heldViews.set(seat, message.view);
    }
    if (!run.options.shouldCheckInvariants) {
      return [];
    }
    const otherTokens = room.players
      .filter((player) => player.seat !== seat)
      .map((player) => tokenOfSeat(run, player.seat));
    return findLeaks(message, { state: room.state, seat, seed: run.options.seed, otherTokens });
  });
}
