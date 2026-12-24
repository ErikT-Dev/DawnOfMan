import { evictDurableObject, runDurableObjectAlarm, runInDurableObject } from "cloudflare:test";
import { env } from "cloudflare:workers";
import { describe, expect, it } from "vitest";
import { readMatchRow } from "./readMatchRow";
import type { SavedRoomState } from "./SavedRoomState";
import { acceptAll } from "./testing/acceptAll";
import { alarmOf } from "./testing/alarmOf";
import { closeWhileAway } from "./testing/closeWhileAway";
import { continueAll } from "./testing/continueAll";
import { databaseRows } from "./testing/databaseRows";
import { databaseRowsUsedBy } from "./testing/databaseRowsUsedBy";
import { makeGuestToken } from "./testing/makeGuestToken";
import { rejectedReply } from "./testing/rejectedReply";
import { roomOfReply } from "./testing/roomOfReply";
import { savedGameOf } from "./testing/savedGameOf";
import { savedRoomRow } from "./testing/savedRoomRow";
import { sendAs } from "./testing/sendAs";

const ROWS_WRITTEN_PER_MATCH_START = 10;

async function savedStateOf(id: string): Promise<SavedRoomState> {
  return runInDurableObject(
    env.ROOMS.getByName(id),
    (instance, { storage }) => readMatchRow(storage.sql).state,
  );
}

describe("a saved game its players continue", () => {
  it("goes on with the same seats and state, and can be closed and continued again", async () => {
    const game = await savedGameOf(["Again1", "Again2"]);
    const { id, tokens } = game;
    const { game: closed, players } = await savedStateOf(id);

    for (const round of [1, 2]) {
      await continueAll(game);
      expect(await savedRoomRow(id)).toMatchObject({ state: "waiting", players: 2, inRoom: 2 });
      await acceptAll(tokens);

      expect(await savedRoomRow(id)).toEqual({
        state: "running",
        size: 2,
        players: 2,
        matchPlayers: 2,
        closedAt: null,
        inRoom: 2,
      });
      const continued = await savedStateOf(id);
      expect(continued.game).toMatchObject({
        closedAt: null,
        turn: closed.turn,
        round: closed.round,
        hexes: closed.hexes,
      });
      expect(continued.players.map(({ account }) => account)).toEqual(
        players.map(({ account }) => account),
      );
      expect(await alarmOf(id)).toBeGreaterThan(Date.now());
      await closeWhileAway(id);
      expect(await savedRoomRow(id), `closing ${String(round)}`).toMatchObject({ state: "saved" });
    }
  });

  it("shows its room as private, without an owner, and with a size nobody can change", async () => {
    const { id, code, tokens } = await savedGameOf(["Fixed1", "Fixed2"]);
    await env.DB.prepare("UPDATE rooms SET public = 1 WHERE id = ?").bind(id).run();
    const [token = ""] = tokens;

    const { reply } = await sendAs(token, "continue_game", { code });

    expect(roomOfReply(reply)).toMatchObject({
      state: "waiting",
      size: 2,
      owner: undefined,
      players: ["Fixed1"],
    });
    expect([...roomOfReply(reply).matchPlayers].sort()).toEqual(["Fixed1", "Fixed2"]);
    expect(reply).toMatchObject({ view: { room: { isPublic: false } } });
    expect((await sendAs(token, "set_room_size", { code, size: 3 })).reply).toEqual(
      rejectedReply("not_room_owner"),
    );
  });

  it("can be joined with its code by a player with 3 unfinished matches, and by nobody else", async () => {
    const { id, code, tokens } = await savedGameOf(["Coded1", "Coded2"]);
    const [first = "", second = ""] = tokens;
    for (const other of ["CodedB", "CodedC"]) {
      await savedGameOf([`${other}1`, `${other}2`]);
      await env.DB.prepare(
        `INSERT INTO unfinished_matches (account_id, room_id, victory_points)
SELECT accounts.id, rooms.id, 0 FROM accounts, rooms
WHERE accounts.username = 'Coded1' AND rooms.match_players LIKE ?`,
      )
        .bind(`%${other}1%`)
        .run();
    }
    const stranger = await makeGuestToken("CodedStranger");

    expect(roomOfReply((await sendAs(first, "join_room", { code })).reply).players).toEqual([
      "Coded1",
    ]);
    const before = await databaseRows();
    for (const type of ["join_room", "continue_game"]) {
      expect((await sendAs(stranger, type, { code })).reply).toEqual(
        rejectedReply("room_not_found"),
      );
    }
    expect((await sendAs(first, "continue_game", { code })).reply).toEqual(
      rejectedReply("already_busy"),
    );
    expect(await databaseRows()).toEqual(before);
    await sendAs(second, "join_room", { code });
    expect(await savedRoomRow(id)).toMatchObject({ state: "waiting", players: 2 });
  });

  it("waits only for the players still in the match", async () => {
    const game = await savedGameOf(["Fewer1", "Fewer2", "Fewer3"]);
    await env.DB.prepare(
      `DELETE FROM unfinished_matches
WHERE account_id = (SELECT id FROM accounts WHERE username = 'Fewer3')`,
    ).run();
    const [first = "", second = "", gone = ""] = game.tokens;

    expect((await sendAs(gone, "continue_game", { code: game.code })).reply).toEqual(
      rejectedReply("room_not_found"),
    );
    await continueAll({ ...game, tokens: [first, second] });
    await acceptAll([first, second]);

    expect(await savedRoomRow(game.id)).toMatchObject({
      state: "running",
      size: 2,
      players: 2,
      matchPlayers: 3,
    });
  });

  it("writes few enough rows for 4 players, the last yes included", async () => {
    const game = await savedGameOf(["Cost1", "Cost2", "Cost3", "Cost4"]);
    await continueAll(game);
    await acceptAll(game.tokens.slice(0, -1));

    const { written } = await databaseRowsUsedBy(async () => acceptAll(game.tokens.slice(-1)));

    expect(await savedRoomRow(game.id)).toMatchObject({ state: "running" });
    expect(written).toBeGreaterThan(0);
    expect(written).toBeLessThanOrEqual(ROWS_WRITTEN_PER_MATCH_START);
  });

  it("goes on by its alarm when the room could not be told of the last yes", async () => {
    const game = await savedGameOf(["Untold1", "Untold2"]);
    await continueAll(game);
    await env.DB.prepare(
      `UPDATE rooms SET state = 'running', asked_at = NULL, accepted = (
SELECT json_group_array(place.value ->> 'account') FROM json_each(rooms.players) AS place
) WHERE id = ?`,
    )
      .bind(game.id)
      .run();
    await evictDurableObject(env.ROOMS.getByName(game.id));

    await runDurableObjectAlarm(env.ROOMS.getByName(game.id));

    expect(await savedRoomRow(game.id)).toMatchObject({ state: "running", closedAt: null });
    expect((await savedStateOf(game.id)).game.closedAt).toBeNull();
  });

  it("stays closed when it closed again before the database noted that it went on", async () => {
    const game = await savedGameOf(["Twice1", "Twice2"]);
    await continueAll(game);
    await acceptAll(game.tokens);
    await env.DB.prepare(
      `UPDATE rooms SET accepted = (
SELECT json_group_array(place.value ->> 'account') FROM json_each(rooms.players) AS place
) WHERE id = ?`,
    )
      .bind(game.id)
      .run();

    await closeWhileAway(game.id);

    expect(await savedRoomRow(game.id)).toMatchObject({ state: "saved", inRoom: 0 });
    expect((await savedStateOf(game.id)).game.closedAt).not.toBeNull();
  });

  it("is not found when its save is outdated", async () => {
    const { id, code, tokens } = await savedGameOf(["Outdated1", "Outdated2"]);
    const stub = env.ROOMS.getByName(id);
    await runInDurableObject(stub, (instance, { storage }) => {
      storage.sql.exec("UPDATE saved_match SET schema_version = 0");
    });
    await evictDurableObject(stub);

    const { reply } = await sendAs(tokens[0] ?? "", "continue_game", { code });

    expect(reply).toEqual(rejectedReply("room_not_found"));
    expect(await savedRoomRow(id)).toBeNull();
  });
});
