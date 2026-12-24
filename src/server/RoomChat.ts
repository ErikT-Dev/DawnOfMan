import type { RoomSql } from "./RoomSql";

export type RoomChat = {
  readonly sql: RoomSql;
  readonly connections: ReadonlyArray<WebSocket>;
};
