export type HeldCard = {
  readonly card: number;
  readonly discovered: ReadonlyArray<string>;
  readonly mastered: ReadonlyArray<string>;
  readonly chosen: Readonly<Record<string, string>>;
};
