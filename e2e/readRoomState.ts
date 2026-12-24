import { readdirSync } from "node:fs";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { expect, type APIRequestContext } from "@playwright/test";
import * as v from "valibot";
import { apply } from "../src/rules/apply";
import { createMatch } from "../src/rules/createMatch";
import type { GameState } from "../src/rules/GameState";
import type { PlayerCount } from "../src/rules/PlayerCount";
import { GAME_ACTION_SCHEMA } from "../src/server/GAME_ACTION_SCHEMA";
import { SITE_SECRET } from "../tools/harness/SITE_SECRET.ts";

const LOCAL_D1_FOLDER = ".wrangler/state/v3/d1/miniflare-D1DatabaseObject";

const ROOM_ID_ROW_SCHEMA = v.object({ id: v.string() });

const REPLAY_SCHEMA = v.object({
  seed: v.number(),
  setup: v.object({ startedAt: v.number(), clockScale: v.number() }),
  actionLog: v.array(v.object({ action: GAME_ACTION_SCHEMA })),
});

type RoomState = {
  readonly state: GameState;
  readonly seed: number;
};

function roomIdIn(file: string, code: string): ReadonlyArray<string> {
  const database = new DatabaseSync(join(LOCAL_D1_FOLDER, file), { readOnly: true });
  try {
    const hasRooms = database
      .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'rooms'")
      .all();
    return hasRooms.length === 0
      ? []
      : database
          .prepare("SELECT id FROM rooms WHERE code = ?")
          .all(code)
          .map((row) => v.parse(ROOM_ID_ROW_SCHEMA, row).id);
  } finally {
    database.close();
  }
}

function roomIdForCode(code: string): string {
  const ids = readdirSync(LOCAL_D1_FOLDER)
    .filter((file) => file.endsWith(".sqlite") && file !== "metadata.sqlite")
    .flatMap((file) => roomIdIn(file, code));
  expect(ids).toHaveLength(1);
  return ids[0] ?? "";
}

export async function readRoomState(
  request: APIRequestContext,
  code: string,
  players: PlayerCount,
): Promise<RoomState> {
  const response = await request.get(`/site/rooms/${roomIdForCode(code)}/replay`, {
    headers: { Authorization: `Bearer ${SITE_SECRET}` },
  });
  expect(response.status()).toBe(200);
  const { seed, setup, actionLog } = v.parse(REPLAY_SCHEMA, await response.json());
  let { state } = createMatch(players, seed, setup.startedAt, setup.clockScale);
  for (const { action } of actionLog) {
    const result = apply(state, action);
    expect(result.ok).toBe(true);
    state = result.ok ? result.value : state;
  }
  return { state, seed };
}
