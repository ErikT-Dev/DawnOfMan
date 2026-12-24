import * as v from "valibot";
import type { TestHarness } from "wrangler";
import { roomStorageOf } from "./roomStorageOf.ts";

const LATEST_CONTINUING = `SELECT max(action ->> 'receivedAt') AS wentOnAt FROM action_log
WHERE action ->> 'type' = 'continue_match'`;

const WENT_ON_ROW_SCHEMA = v.object({ wentOnAt: v.nullable(v.number()) });

export async function matchWentOnAt(server: TestHarness, roomId: string): Promise<number | null> {
  const storage = await roomStorageOf(server, roomId);
  const [row] = await storage.exec(LATEST_CONTINUING);
  return v.parse(WENT_ON_ROW_SCHEMA, row).wentOnAt;
}
