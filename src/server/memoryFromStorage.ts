import { readMatchRow } from "./readMatchRow";
import type { RoomMemory } from "./RoomMemory";
import type { RoomSql } from "./RoomSql";

export function memoryFromStorage(sql: RoomSql): RoomMemory {
  const { state, actionCount } = readMatchRow(sql);
  return {
    room: {
      state: state.game,
      players: state.players,
      actionLog: [],
      rejectedActions: [],
      awaySeats: [],
    },
    actionCount,
  };
}
