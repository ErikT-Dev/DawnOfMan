import { describe, expect, it } from "vitest";
import { loadSavedMatch } from "../../src/server/loadSavedMatch.ts";
import { saveAcceptedAction } from "../../src/server/saveAcceptedAction.ts";
import { saveNewMatch } from "../../src/server/saveNewMatch.ts";
import { startRoomMatch } from "../../src/server/startRoomMatch.ts";
import { createMemoryRoomStorage } from "./createMemoryRoomStorage.ts";
import { ACTION_ID_SCHEMA } from "../../src/shared/ACTION_ID_SCHEMA.ts";
import * as v from "valibot";
import { ACCOUNT_ID_SCHEMA } from "../../src/shared/ACCOUNT_ID_SCHEMA.ts";

describe("createMemoryRoomStorage", () => {
  it("saves a match the way the room does and loads it back", () => {
    const storage = createMemoryRoomStorage();
    const accounts = ["a", "b"].map((name) => v.parse(ACCOUNT_ID_SCHEMA, name));
    const { setup, room } = startRoomMatch(accounts, 5, 0);
    saveNewMatch(storage.sql, 5, setup, { game: room.state, players: room.players });
    const logged = {
      actionId: v.parse(ACTION_ID_SCHEMA, "action-1"),
      action: { type: "end_turn" as const, by: 1 as const, receivedAt: 0 },
    };
    const rows = saveAcceptedAction(storage.sql, { room, actionCount: 1 }, logged);
    const saved = loadSavedMatch(storage.sql);
    expect([rows, saved?.seed, saved?.actionLog]).toEqual([2, 5, [logged]]);
    expect(storage.savedMatchBytes()).toBeGreaterThan(storage.stateRowBytes());
    storage.close();
  });

  it("loads the log of an older match, whose discovery named two techs", () => {
    const storage = createMemoryRoomStorage();
    const accounts = ["a", "b"].map((name) => v.parse(ACCOUNT_ID_SCHEMA, name));
    const { setup, room } = startRoomMatch(accounts, 5, 0);
    saveNewMatch(storage.sql, 5, setup, { game: room.state, players: room.players });
    const techs = ["Learning", "Curiosity"];
    const logged = {
      actionId: v.parse(ACTION_ID_SCHEMA, "action-1"),
      action: { type: "discover" as const, techs, by: 1 as const, receivedAt: 0 },
    };
    saveAcceptedAction(storage.sql, { room, actionCount: 1 }, logged);
    expect(loadSavedMatch(storage.sql)?.actionLog).toEqual([logged]);
    storage.close();
  });
});
