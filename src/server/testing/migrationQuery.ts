import { env } from "cloudflare:workers";
import * as v from "valibot";

const MIGRATIONS_SCHEMA = v.array(v.object({ name: v.string(), queries: v.array(v.string()) }));

export function migrationQuery(migration: string, start: string): string {
  const migrations = v.parse(MIGRATIONS_SCHEMA, Reflect.get(env, "TEST_MIGRATIONS"));
  const found = migrations
    .find(({ name }) => name === migration)
    ?.queries.find((query) => query.trimStart().startsWith(start));
  if (found === undefined) {
    throw new Error(`${migration} has no query that starts with ${start}`);
  }
  return found;
}
