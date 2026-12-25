import { endPointsOf } from "../rules/endPointsOf";
import type { ClosedMatch } from "./ClosedMatch";
import type { RoomMemory } from "./RoomMemory";

export function closedMatchOf(memory: RoomMemory | null): ClosedMatch | null {
  if (memory === null || memory.room.state.closedAt === null) {
    return null;
  }
  const { state, players } = memory.room;
  return {
    closedAt: memory.room.state.closedAt,
    round: state.round,
    points: players.flatMap(({ account, seat }) =>
      state.tribes
        .filter((tribe) => tribe.seat === seat)
        .map((tribe) => ({ account, points: tribe.victoryPoints + endPointsOf(tribe) })),
    ),
  };
}
