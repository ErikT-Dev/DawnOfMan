type OldLogRow = {
  readonly seat: number;
  readonly actionId: string;
  readonly position: number;
  readonly action: string;
};

export type OldSave = {
  readonly savedMatch: {
    readonly schemaVersion: number;
    readonly seed: number;
    readonly setup: string;
    readonly state: string;
    readonly actionCount: number;
  };
  readonly actionLog: ReadonlyArray<OldLogRow>;
};
