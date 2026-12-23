import type { SiteDatabase } from "./SiteDatabase.ts";
import type { SiteQuery } from "./SiteQuery.ts";
import type { SiteStatement } from "./SiteStatement.ts";

export type StatementMaker = {
  readonly database: SiteDatabase;
  readonly statementFor: (query: SiteQuery) => SiteStatement;
};
