export type DayActions = {
  readonly dayEndsAt: number;
  readonly actions: Readonly<Record<string, number>>;
};
