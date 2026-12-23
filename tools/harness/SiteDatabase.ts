import type { SiteRows } from "./SiteRows.ts";
import type { SiteStatement } from "./SiteStatement.ts";

export type SiteDatabase = {
  readonly prepare: (query: string) => SiteStatement;
  readonly batch: (statements: Array<SiteStatement>) => Promise<ReadonlyArray<SiteRows>>;
};
