import type { RoomSqlCursor } from "./RoomSqlCursor";

export type RoomSql = {
  readonly exec: (
    query: string,
    ...bindings: ReadonlyArray<string | number | null>
  ) => RoomSqlCursor;
};
