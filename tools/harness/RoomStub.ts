export type RoomStub = {
  readonly connectedAccounts: () => Promise<ReadonlyArray<string>>;
  readonly refresh: () => Promise<void>;
};
