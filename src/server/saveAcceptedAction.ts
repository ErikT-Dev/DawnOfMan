import type { RoomSql } from "./RoomSql";
import type { LoggedAction } from "./LoggedAction";
import type { RoomMemory } from "./RoomMemory";
import type { SavedRoomState } from "./SavedRoomState";

export function saveAcceptedAction(sql: RoomSql, memory: RoomMemory, logged: LoggedAction): number {
  const { state: game, players, dayActions } = memory.room;
  const state: SavedRoomState = { game, players, dayActions };
  const updated = sql.exec(
    "UPDATE saved_match SET state = ?, action_count = ? WHERE id = 1",
    JSON.stringify(state),
    memory.actionCount,
  );
  const inserted = sql.exec(
    "INSERT INTO action_log (seat, action_id, position, action) VALUES (?, ?, ?, ?)",
    logged.action.by,
    logged.actionId,
    memory.actionCount - 1,
    JSON.stringify(logged.action),
  );
  return updated.rowsWritten + inserted.rowsWritten;
}
