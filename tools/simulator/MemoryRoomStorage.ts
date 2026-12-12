import type { RoomSql } from "../../src/server/RoomSql.ts";

export type MemoryRoomStorage = {
  readonly sql: RoomSql;
  readonly stateRowBytes: () => number;
  readonly savedMatchBytes: () => number;
  readonly close: () => void;
};
