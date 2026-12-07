export type PublishedRulebook = {
  readonly slug: string;
  readonly url: string;
  readonly version: string;
  readonly files: Readonly<Record<string, string>>;
};
