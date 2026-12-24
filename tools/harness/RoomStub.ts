export type RoomStub = {
  readonly connectedAccounts: () => Promise<ReadonlyArray<string>>;
  readonly restart: () => Promise<void>;
  readonly refresh: () => Promise<void>;
};
