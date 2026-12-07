export type RenderContext = {
  readonly knownIds: ReadonlySet<string>;
  readonly sectionPrefix: string;
  readonly figures: Readonly<Record<string, string>>;
};
