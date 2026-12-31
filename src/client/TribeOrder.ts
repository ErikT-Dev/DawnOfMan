export type TribeOrder = {
  readonly waiting: ReadonlyArray<number> | null;
  readonly change: (order: ReadonlyArray<number>) => void;
};
