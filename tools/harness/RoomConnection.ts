export type RoomConnection = {
  readonly code: string;
  readonly messages: () => ReadonlyArray<string>;
  readonly send: (raw: string) => void;
  readonly waitFor: (
    isDone: (messages: ReadonlyArray<string>) => boolean,
    what: string,
  ) => Promise<void>;
  readonly close: () => void;
};
