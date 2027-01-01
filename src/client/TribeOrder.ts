export type TribeOrder = {
  readonly waiting: ReadonlyArray<number> | null;
  readonly canChangeNow: boolean;
  readonly change: (order: ReadonlyArray<number>) => void;
};
