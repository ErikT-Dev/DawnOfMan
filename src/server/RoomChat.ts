import type { RoomSql } from "./RoomSql";

export type RoomChat = {
  readonly sql: RoomSql;
  readonly db: D1Database;
  readonly connections: () => ReadonlyArray<WebSocket>;
};
