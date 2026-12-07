export type PageSummary = {
  readonly lede: string;
  readonly hexCount: number;
  readonly cardCount: number;
  readonly ageCount: number;
  readonly navigation: ReadonlyArray<readonly [string, string]>;
};
