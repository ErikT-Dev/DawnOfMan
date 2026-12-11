import type { SiteRows } from "./SiteRows.ts";

export type SiteStatement = {
  readonly bind: (...values: ReadonlyArray<string | number>) => SiteStatement;
  readonly all: () => Promise<SiteRows>;
};
