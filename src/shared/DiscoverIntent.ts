export type DiscoverIntent = {
  readonly type: "discover";
  readonly techs: ReadonlyArray<string>;
  readonly choices?: Readonly<Record<string, string>>;
};
