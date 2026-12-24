import type { TestHarness } from "wrangler";
import { queryRowsTogether } from "./queryRowsTogether.ts";
import { readRoomRows } from "./readRoomRows.ts";
import { roomStorageOf } from "./roomStorageOf.ts";

export async function setMatchEndToNow(server: TestHarness, code: string): Promise<void> {
  const now = Date.now();
  await queryRowsTogether(
    server,
    ["rooms", "replays"].map((table) => ({
      query: `UPDATE ${table} SET ended_at = ?1 WHERE code = ?2`,
      values: [now, code],
    })),
  );
  for (const { id } of await readRoomRows(server, "code = ?1", code)) {
    await (await roomStorageOf(server, id)).exec("UPDATE match_replays SET ended_at = ?", now);
  }
}
