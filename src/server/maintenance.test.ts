import { env, exports } from "cloudflare:workers";
import { afterEach, describe, expect, it, vi } from "vitest";
import { NOTE_UNFINISHED_MATCH } from "./NOTE_UNFINISHED_MATCH";
import { databaseRows } from "./testing/databaseRows";
import { rejectedReply } from "./testing/rejectedReply";
import { roomIdOf } from "./testing/roomIdOf";
import { roomOfReply } from "./testing/roomOfReply";
import { roomTabOf } from "./testing/roomTabOf";
import type { RoomTab } from "./testing/RoomTab";
import { runningMatchOf } from "./testing/runningMatchOf";
import { savedGameOf } from "./testing/savedGameOf";
import { savedRoomRow } from "./testing/savedRoomRow";
import { sendAs } from "./testing/sendAs";
import { testRoomOf } from "./testing/testRoomOf";
import { waitingRoom } from "./testing/waitingRoom";
import { watchConsole } from "./testing/watchConsole";

const ADDRESS = "https://dawn-of-man.test/site/maintenance";
const LEFT_ROOM = 4002;
const MATCH_CLOSED = 4006;
const ROOMS_PER_STEP = 20;
const ON = { isUnderMaintenance: true };
const OFF = { isUnderMaintenance: false };
const NOTHING_OPEN = { inProgress: 0, testMatchesInProgress: 0, openRooms: 0 };

type Answer = { readonly status: number; readonly text: string };

async function request(
  method: string,
  body: unknown = null,
  authorization = `Bearer ${env.SITE_SECRET}`,
): Promise<Answer> {
  const response = await exports.default.fetch(ADDRESS, {
    method,
    headers: { Authorization: authorization },
    ...(method === "GET" ? {} : { body: JSON.stringify(body) }),
  });
  return { status: response.status, text: await response.text() };
}

async function stateAfter(method: string, body: unknown = null): Promise<unknown> {
  return JSON.parse((await request(method, body)).text);
}

async function openTab(code: string, token: string): Promise<RoomTab> {
  const { webSocket } = await exports.default.fetch(
    `https://dawn-of-man.test/api/rooms/${code}/connect`,
    { headers: { Upgrade: "websocket", "Sec-WebSocket-Protocol": `dawn-of-man, ${token}` } },
  );
  if (webSocket === null) {
    throw new Error("the room did not open a connection");
  }
  const tab = roomTabOf(webSocket, token);
  webSocket.accept();
  await expect.poll(() => tab.received.length).toBeGreaterThan(0);
  return tab;
}

afterEach(async () => {
  await env.DB.batch([
    env.DB.prepare("UPDATE accounts SET room_id = NULL"),
    env.DB.prepare("DELETE FROM rooms"),
    env.DB.prepare("DELETE FROM maintenance"),
  ]);
});

describe("the maintenance switch", () => {
  it("is an unknown address without the site's secret, and changes nothing", async () => {
    const before = await databaseRows();
    const unknown = { status: 404, text: "Not found" };

    expect(await request("GET", null, "Bearer not-the-secret")).toEqual(unknown);
    expect(await request("POST", ON, "Bearer not-the-secret")).toEqual(unknown);
    expect(await request("POST", ON, "")).toEqual(unknown);
    expect(await request("PUT", ON)).toEqual(unknown);
    expect(await databaseRows()).toEqual(before);
  });

  it("refuses a message it cannot read, and changes nothing", async () => {
    const before = await databaseRows();

    for (const body of [null, {}, { isUnderMaintenance: "yes" }]) {
      const { status, text } = await request("POST", body);
      expect([status, JSON.parse(text)]).toEqual([400, rejectedReply("malformed_message")]);
    }
    expect(await databaseRows()).toEqual(before);
  });

  it("stays as it is until it is switched again", async () => {
    expect(await stateAfter("GET")).toEqual({ ...OFF, ...NOTHING_OPEN });
    expect(await stateAfter("POST", ON)).toEqual({ ...ON, ...NOTHING_OPEN });
    expect(await stateAfter("POST", ON)).toEqual({ ...ON, ...NOTHING_OPEN });
    expect(await stateAfter("GET")).toEqual({ ...ON, ...NOTHING_OPEN });
    expect(await stateAfter("POST", OFF)).toEqual({ ...OFF, ...NOTHING_OPEN });
  });
});

describe("switching maintenance on", () => {
  it("closes the running matches as saved games, test matches too, and tells their players", async () => {
    const match = await runningMatchOf(["Runs1", "Runs2"]);
    const testMatch = await testRoomOf("Runs3", 2);
    const tab = await openTab(match.code, match.tokens[0] ?? "");
    expect(await stateAfter("GET")).toEqual({
      ...OFF,
      inProgress: 1,
      testMatchesInProgress: 1,
      openRooms: 2,
    });

    expect(await stateAfter("POST", ON)).toEqual({ ...ON, ...NOTHING_OPEN });

    expect(await tab.closed).toBe(MATCH_CLOSED);
    for (const { id } of [match, testMatch]) {
      expect(await savedRoomRow(id)).toMatchObject({
        state: "saved",
        matchPlayers: 2,
        inRoom: 0,
      });
    }
  });

  it("deletes a waiting room, and a saved game that waits to continue stays a saved game", async () => {
    const [owner = ""] = await waitingRoom(3, ["Waits1", "Waits2"]);
    const { code } = roomOfReply((await sendAs(owner, "open_site")).reply);
    const id = await roomIdOf(code);
    const tab = await openTab(code, owner);
    const game = await savedGameOf(["Waits3", "Waits4"]);
    await sendAs(game.tokens[0] ?? "", "continue_game", { code: game.code });
    const closedBefore = await savedRoomRow(game.id);
    expect(closedBefore).toMatchObject({ state: "waiting", players: 1, inRoom: 1 });

    expect(await stateAfter("POST", ON)).toEqual({ ...ON, ...NOTHING_OPEN });

    expect(await tab.closed).toBe(LEFT_ROOM);
    expect(await savedRoomRow(id)).toBeNull();
    expect(await savedRoomRow(game.id)).toEqual({
      ...closedBefore,
      state: "saved",
      players: 0,
      inRoom: 0,
    });
    await stateAfter("POST", OFF);
    expect((await sendAs(owner, "open_site")).reply).toMatchObject({ view: { room: null } });
    for (const token of game.tokens) {
      const { status } = await sendAs(token, "continue_game", { code: game.code });
      expect(status).toBe(200);
    }
  });

  it("closes a match whose room has not started it yet", async () => {
    const [owner = ""] = await waitingRoom(2, ["Starts1", "Starts2"]);
    const { code } = roomOfReply((await sendAs(owner, "open_site")).reply);
    const id = await roomIdOf(code);
    await env.DB.batch([
      env.DB.prepare(
        `UPDATE rooms SET state = 'running', asked_at = NULL, accepted = (
SELECT json_group_array(place.value ->> 'account') FROM json_each(rooms.players) AS place
) WHERE id = ?`,
      ).bind(id),
      env.DB.prepare(NOTE_UNFINISHED_MATCH).bind(id),
    ]);

    expect(await stateAfter("POST", ON)).toEqual({ ...ON, ...NOTHING_OPEN });

    expect(await savedRoomRow(id)).toMatchObject({ state: "saved", matchPlayers: 2, inRoom: 0 });
  });

  it("leaves a room it cannot reach for the next step", async () => {
    await waitingRoom(2, ["Reaches1"]);
    const linesLogged = watchConsole();
    const failing = vi.spyOn(env.ROOMS, "getByName").mockImplementationOnce(() => {
      throw new Error("away");
    });

    expect(await stateAfter("POST", ON)).toEqual({ ...ON, ...NOTHING_OPEN, openRooms: 1 });
    failing.mockRestore();
    expect(linesLogged().length).toBeGreaterThan(0);

    expect(await stateAfter("POST", ON)).toEqual({ ...ON, ...NOTHING_OPEN });
  });

  it(
    "closes a limited number of rooms at a time and says how many are left",
    { timeout: 20_000 },
    async () => {
      await env.DB.prepare(
        `INSERT INTO rooms (id, code, size, public, state, players, accepted, created_at)
SELECT 'many-' || value, 'MANY' || value, 2, 0, 'waiting', '[]', '[]', 0
FROM json_each(?)`,
      )
        .bind(JSON.stringify(Array.from({ length: ROOMS_PER_STEP + 1 }, (unused, index) => index)))
        .run();

      expect(await stateAfter("POST", ON)).toMatchObject({ openRooms: 1 });
      expect(await stateAfter("POST", ON)).toMatchObject({ openRooms: 0 });
    },
  );
});
