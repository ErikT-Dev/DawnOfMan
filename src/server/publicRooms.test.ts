import { createScheduledController, runDurableObjectAlarm } from "cloudflare:test";
import { env, exports } from "cloudflare:workers";
import { afterEach, describe, expect, it } from "vitest";
import { parseSiteListMessage } from "../shared/parseSiteListMessage";
import type { PublicRoomView } from "../shared/PublicRoomView";
import { PLACE_OF_ACCOUNT } from "./PLACE_OF_ACCOUNT";
import { refreshPublicRooms } from "./refreshPublicRooms";
import { databaseRowsUsedBy } from "./testing/databaseRowsUsedBy";
import { iconOf } from "./testing/iconOf";
import { makeGuestToken } from "./testing/makeGuestToken";
import { registeredToken } from "./testing/registeredToken";
import { roomOfReply } from "./testing/roomOfReply";
import { sendAs } from "./testing/sendAs";
import { watchConsole } from "./testing/watchConsole";
import worker from "./worker";

const ROWS_READ_PER_LOBBY_LOAD = 100;
const MOST_ROOMS_LISTED = 40;
const QUESTION_MS = 20_000;

const ADD_WAITING_ROOM = `INSERT INTO rooms
(id, code, size, public, state, players, accepted, created_at)
SELECT ?1, ?1, 4, 1, 'waiting', json_array(${PLACE_OF_ACCOUNT}), '[]', ?2
FROM accounts WHERE username = ?3`;

const ADD_SAVED_GAME = `INSERT INTO rooms
(id, code, size, public, state, players, accepted, created_at, match_players, closed_at, round)
SELECT ?1, ?1, 4, 0, 'saved', '[]', '[]', 0, json_group_array(json(${PLACE_OF_ACCOUNT})), 1, 5
FROM accounts WHERE username IN (SELECT value FROM json_each(?2))`;

const ADD_PLAYERS_OF_SAVED_GAME = `INSERT INTO unfinished_matches (account_id, room_id, victory_points)
SELECT id, ?1, 10 FROM accounts WHERE username IN (SELECT value FROM json_each(?2))`;

type LobbyTab = {
  readonly texts: ReadonlyArray<string>;
  readonly roomLists: ReadonlyArray<ReadonlyArray<PublicRoomView>>;
  readonly close: () => Promise<void>;
};

const opened: LobbyTab[] = [];

function roomsIn(text: string): ReadonlyArray<ReadonlyArray<PublicRoomView>> {
  const list = parseSiteListMessage(text);
  return list.ok && list.value.type === "public_rooms" ? [list.value.rooms] : [];
}

function savedGameCountIn(texts: ReadonlyArray<string>): number {
  return texts.flatMap((text) => {
    const list = parseSiteListMessage(text);
    return list.ok && list.value.type === "saved_games" ? list.value.games : [];
  }).length;
}

async function openTab(token: string | null = null): Promise<LobbyTab> {
  const { webSocket: socket } = await exports.default.fetch(
    "https://dawn-of-man.test/api/players-online/connect",
    {
      headers: {
        Upgrade: "websocket",
        "Sec-WebSocket-Protocol": ["dawn-of-man", token ?? []].flat().join(", "),
      },
    },
  );
  const texts: string[] = [];
  const roomLists: Array<ReadonlyArray<PublicRoomView>> = [];
  const closed = new Promise<void>((resolve) => {
    socket?.addEventListener("close", () => {
      resolve();
    });
  });
  socket?.addEventListener("message", (event) => {
    texts.push(String(event.data));
    roomLists.push(...roomsIn(String(event.data)));
  });
  socket?.accept();
  await expect.poll(() => roomLists.length).toBeGreaterThan(0);
  const tab: LobbyTab = {
    texts,
    roomLists,
    close: async () => {
      socket?.close(1000, "done");
      await closed;
    },
  };
  opened.push(tab);
  return tab;
}

function roomsOn(tab: LobbyTab): ReadonlyArray<PublicRoomView> {
  return tab.roomLists.at(-1) ?? [];
}

function playersPerRoomOn(tab: LobbyTab): ReadonlyArray<ReadonlyArray<string>> {
  return roomsOn(tab).map(({ players }) => players.map(({ username }) => username));
}

async function createRoom(owner: string, size: number, isPublic = true): Promise<string> {
  return roomOfReply((await sendAs(owner, "create_room", { isPublic, size })).reply).code;
}

async function idOf(code: string): Promise<string> {
  return String(await env.DB.prepare("SELECT id FROM rooms WHERE code = ?").bind(code).first("id"));
}

async function addWaitingRooms(count: number, player: string): Promise<void> {
  const add = env.DB.prepare(ADD_WAITING_ROOM);
  await env.DB.batch(
    [...Array(count).keys()].map((place) =>
      add.bind(`listed-${String(place).padStart(2, "0")}`, count - place, player),
    ),
  );
}

async function giveSavedGames(count: number, players: ReadonlyArray<string>): Promise<void> {
  const names = JSON.stringify(players);
  await env.DB.batch(
    [...Array(count).keys()]
      .map((place) => `saved-${String(place)}`)
      .flatMap((id) => [
        env.DB.prepare(ADD_SAVED_GAME).bind(id, names),
        env.DB.prepare(ADD_PLAYERS_OF_SAVED_GAME).bind(id, names),
      ]),
  );
}

afterEach(async () => {
  await env.DB.batch([
    env.DB.prepare("UPDATE accounts SET room_id = NULL"),
    env.DB.prepare("DELETE FROM rooms"),
  ]);
  await Promise.all(opened.splice(0).map(async (tab) => tab.close()));
  await refreshPublicRooms(env);
});

describe("the list of public rooms", () => {
  it("shows a visitor the code, size, names and icons of public rooms and nothing else", async () => {
    const [ann, bob] = await Promise.all([makeGuestToken("List1"), makeGuestToken("List2")]);
    const code = await createRoom(ann, 3);
    await createRoom(bob, 3, false);

    const visitor = await openTab();

    expect(roomsOn(visitor)).toEqual([
      { code, size: 3, players: [{ username: "List1", icon: await iconOf("List1") }] },
    ]);
    const { results } = await env.DB.prepare("SELECT id FROM accounts").all();
    const shown = visitor.texts.join();
    expect(results.filter((row) => shown.includes(String(row["id"])))).toEqual([]);
    expect(shown).not.toContain(await idOf(code));
  });

  it("changes in open tabs when a room is made, joined, resized, left and closed", async () => {
    const [ann, bob] = await Promise.all([makeGuestToken("Turn1"), makeGuestToken("Turn2")]);
    const visitor = await openTab();

    const code = await createRoom(ann, 3);
    await expect.poll(() => playersPerRoomOn(visitor)).toEqual([["Turn1"]]);
    await sendAs(bob, "join_room", { code });
    await expect.poll(() => playersPerRoomOn(visitor)).toEqual([["Turn1", "Turn2"]]);
    await sendAs(ann, "set_room_size", { code, size: 4 });
    await expect.poll(() => roomsOn(visitor)[0]?.size).toBe(4);
    await sendAs(ann, "leave_room", { code });
    await expect.poll(() => playersPerRoomOn(visitor)).toEqual([["Turn2"]]);
    await sendAs(bob, "log_out");
    await expect.poll(() => playersPerRoomOn(visitor)).toEqual([]);
  });

  it("leaves out a room in its start question and shows it again after the room removes the silent", async () => {
    const [ann, bob] = await Promise.all([makeGuestToken("Ask1"), makeGuestToken("Ask2")]);
    const code = await createRoom(ann, 2);
    const visitor = await openTab();

    await sendAs(bob, "join_room", { code });
    await expect.poll(() => playersPerRoomOn(visitor)).toEqual([]);
    await sendAs(ann, "answer_start", { answer: "yes" });
    await env.DB.prepare("UPDATE rooms SET asked_at = asked_at - ?1 WHERE code = ?2")
      .bind(QUESTION_MS, code)
      .run();
    await runDurableObjectAlarm(env.ROOMS.getByName(await idOf(code)));

    await expect.poll(() => playersPerRoomOn(visitor)).toEqual([["Ask1"]]);
  });

  it("is not sent again for a change of a private room", async () => {
    const [ann, bob] = await Promise.all([makeGuestToken("Hush1"), makeGuestToken("Hush2")]);
    const visitor = await openTab();
    const received = visitor.roomLists.length;

    const code = await createRoom(ann, 3, false);
    await sendAs(bob, "join_room", { code });

    await openTab();
    expect(visitor.roomLists).toHaveLength(received);
  });

  it("corrects itself once a day when a change was not told", async () => {
    await makeGuestToken("Daily1");
    const visitor = await openTab();
    await addWaitingRooms(1, "Daily1");

    await worker.scheduled(createScheduledController(), env);

    await expect.poll(() => playersPerRoomOn(visitor)).toEqual([["Daily1"]]);
  });

  it("does not fail the change of a room when it cannot be read", async () => {
    const ann = await makeGuestToken("Broken1");
    const visitor = await openTab();
    await env.DB.prepare(ADD_WAITING_ROOM).bind("unreadable", 0, "Broken1").run();
    await env.DB.prepare("UPDATE rooms SET size = 9 WHERE id = 'unreadable'").run();
    const errors = watchConsole();

    const code = await createRoom(ann, 3);

    expect(code).toHaveLength(6);
    expect(errors()).toContainEqual(["The public rooms could not be read.", expect.anything()]);
    expect(playersPerRoomOn(visitor)).toEqual([]);
    await env.DB.prepare("DELETE FROM rooms WHERE id = 'unreadable'").run();
    expect(playersPerRoomOn(await openTab())).toEqual([["Broken1"]]);
  });
});

describe("the rows read to show the lobby", () => {
  it("stay within the budget with more public rooms than the list shows and 3 saved games", async () => {
    const token = await registeredToken("Reader", { email: "lobby-reader@example.com" });
    await Promise.all(["Saved2", "Saved3", "Saved4"].map(makeGuestToken));
    await giveSavedGames(3, ["Reader", "Saved2", "Saved3", "Saved4"]);
    await addWaitingRooms(MOST_ROOMS_LISTED + 10, "Reader");

    const { read } = await databaseRowsUsedBy(async () => {
      await sendAs(token, "open_site");
      const { texts } = await openTab(token);
      await expect.poll(() => savedGameCountIn(texts)).toBe(3);
    });

    const codes = opened.flatMap(roomsOn).map(({ code }) => code);
    expect(codes).toHaveLength(MOST_ROOMS_LISTED);
    expect(codes[0]).toBe("listed-49");
    expect(codes).not.toContain("listed-00");
    expect(read).toBeGreaterThanOrEqual(MOST_ROOMS_LISTED);
    expect(read).toBeLessThanOrEqual(ROWS_READ_PER_LOBBY_LOAD);
  });
});
