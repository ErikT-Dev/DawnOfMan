import type { SiteStatement } from "./SiteStatement.ts";

export type SiteDatabase = {
  readonly prepare: (query: string) => SiteStatement;
};
