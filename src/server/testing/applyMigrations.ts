import { applyD1Migrations } from "cloudflare:test";
import { env } from "cloudflare:workers";
import * as v from "valibot";

const MIGRATIONS_SCHEMA = v.array(v.object({ name: v.string(), queries: v.array(v.string()) }));

const migrations: unknown = Reflect.get(env, "TEST_MIGRATIONS");
await applyD1Migrations(env.DB, v.parse(MIGRATIONS_SCHEMA, migrations));
