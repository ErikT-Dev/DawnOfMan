export type RoomTab = {
  readonly received: ReadonlyArray<unknown>;
  readonly send: (message: Readonly<Record<string, unknown>>) => void;
  readonly closed: Promise<number>;
  readonly close: () => void;
};
