export type RoomSqlCursor = {
  readonly rowsWritten: number;
  readonly toArray: () => ReadonlyArray<unknown>;
  readonly one: () => unknown;
};
