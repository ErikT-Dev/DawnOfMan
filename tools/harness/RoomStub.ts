export type RoomStub = {
  readonly connectedAccounts: () => Promise<ReadonlyArray<string>>;
};
