import { runInDurableObject } from "cloudflare:test";
import { env } from "cloudflare:workers";

export async function tablesIn(id: string): Promise<ReadonlyArray<unknown>> {
  return runInDurableObject(env.ROOMS.getByName(id), (instance, { storage }) =>
    storage.sql
      .exec("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT GLOB '_cf_*'")
      .toArray()
      .map(({ name }) => name),
  );
}
