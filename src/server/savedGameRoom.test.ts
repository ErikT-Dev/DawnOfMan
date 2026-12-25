import { runInDurableObject } from "cloudflare:test";
import { env, exports } from "cloudflare:workers";
import { describe, expect, it, vi } from "vitest";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { findPublicRooms } from "./findPublicRooms";
import { findReplayRoom } from "./findReplayRoom";
import { acceptAll } from "./testing/acceptAll";
import { alarmOf } from "./testing/alarmOf";
import { closeWhileAway } from "./testing/closeWhileAway";
import { continueAll } from "./testing/continueAll";
import { rejectedReply } from "./testing/rejectedReply";
import { roomOfReply } from "./testing/roomOfReply";
import { savedGameOf } from "./testing/savedGameOf";
import { savedRoomRow } from "./testing/savedRoomRow";
import { sendAs } from "./testing/sendAs";
import { testRoomOf } from "./testing/testRoomOf";
import { watchConsole } from "./testing/watchConsole";

const LEFT_ROOM = 4002;

type RoomTab = {
  readonly received: ReadonlyArray<unknown>;
  readonly closed: Promise<number>;
  readonly send: (message: Readonly<Record<string, unknown>>) => void;
};

async function openRoomTab(code: string, token: string): Promise<RoomTab> {
  const { webSocket: socket } = await exports.default.fetch(
    `https://dawn-of-man.test/api/rooms/${code}/connect`,
    { headers: { Upgrade: "websocket", "Sec-WebSocket-Protocol": `dawn-of-man, ${token}` } },
  );
  if (socket === null) {
    throw new Error("the room did not open a connection");
  }
  const received: unknown[] = [];
  socket.addEventListener("message", (event) => {
    received.push(JSON.parse(String(event.data)));
  });
  const closed = new Promise<number>((resolve) => {
    socket.addEventListener("close", (event) => {
      resolve(event.code);
    });
  });
  socket.accept();
  return {
    received,
    closed,
    send: (message) => {
      socket.send(JSON.stringify({ protocolVersion: PROTOCOL_VERSION, token, ...message }));
    },
  };
}

function isView(message: unknown): boolean {
  return JSON.stringify(message).startsWith('{"type":"view"');
}

describe("the waiting room of a saved game", () => {
  it("becomes the saved game it was when its last player leaves, who is not told it closed", async () => {
    const { id, code, tokens } = await savedGameOf(["Leaves1", "Leaves2"]);
    const before = await savedRoomRow(id);
    const [token = ""] = tokens;
    await sendAs(token, "continue_game", { code });
    const tab = await openRoomTab(code, token);

    await sendAs(token, "leave_room", { code });

    expect(await tab.closed).toBe(LEFT_ROOM);

    expect(await savedRoomRow(id)).toEqual(before);
    expect(await alarmOf(id)).toBeNull();
    expect((await sendAs(token, "open_site")).reply).toMatchObject({ view: { room: null } });
  });

  it("gives a player who comes back later their 10 seconds again", async () => {
    const { id, code, tokens } = await savedGameOf(["Fresh1", "Fresh2"]);
    const [token = ""] = tokens;
    await sendAs(token, "continue_game", { code });
    await runInDurableObject(env.ROOMS.getByName(id), (instance, { storage }) => {
      storage.sql.exec("UPDATE away_players SET away_at = away_at - 10000");
    });
    await env.ROOMS.getByName(id).refresh();
    expect(await savedRoomRow(id)).toMatchObject({ state: "saved", players: 0, inRoom: 0 });

    await sendAs(token, "continue_game", { code });

    expect(await savedRoomRow(id)).toMatchObject({ state: "waiting", players: 1, inRoom: 1 });
  });

  it("keeps the rejoin wait of a player who declined, also when nobody is left in it", async () => {
    const game = await savedGameOf(["Declines1", "Declines2"]);
    const [first = "", second = ""] = game.tokens;
    await continueAll(game);
    await sendAs(second, "answer_start", { answer: "no" });
    await sendAs(first, "leave_room", { code: game.code });
    expect(await savedRoomRow(game.id)).toMatchObject({ state: "saved" });

    for (const type of ["continue_game", "join_room"]) {
      expect((await sendAs(second, type, { code: game.code })).reply).toEqual(
        rejectedReply("rejoin_wait"),
      );
    }
    expect(
      roomOfReply((await sendAs(first, "continue_game", { code: game.code })).reply).players,
    ).toEqual(["Declines1"]);
  });

  it("shows a player who comes back after another the whole chat of the match", async () => {
    const game = await savedGameOf(["Chats1", "Chats2"]);
    const { code, tokens } = game;
    const [first = "", second = ""] = tokens;
    await sendAs(first, "continue_game", { code });
    const firstTab = await openRoomTab(code, first);
    firstTab.send({ type: "send_chat", text: "are you coming", actionId: crypto.randomUUID() });
    await expect.poll(() => JSON.stringify(firstTab.received)).toContain("chat_sent");
    await sendAs(second, "continue_game", { code });

    const secondTab = await openRoomTab(code, second);

    await expect.poll(() => JSON.stringify(secondTab.received)).toContain("are you coming");
  });

  it("sends the players in it the match when it goes on", async () => {
    const game = await savedGameOf(["Views1", "Views2"]);
    await continueAll(game);
    const tab = await openRoomTab(game.code, game.tokens[0] ?? "");
    await expect.poll(() => tab.received.length).toBeGreaterThan(0);
    expect(tab.received.filter((message) => isView(message))).toEqual([]);

    await acceptAll(game.tokens);

    await expect.poll(() => tab.received.filter((message) => isView(message)).length).toBe(1);
  });

  it("is not listed as a public room and still exports its match", async () => {
    const { id, code, tokens } = await savedGameOf(["Listed1", "Listed2"]);
    await env.DB.prepare("UPDATE rooms SET public = 1 WHERE id = ?").bind(id).run();
    await sendAs(tokens[0] ?? "", "continue_game", { code });

    expect((await findPublicRooms(env.DB)).map((room) => room.code)).not.toContain(code);
    expect(await findReplayRoom(env.DB, code)).toBe(id);
  });

  it("opens again when the database was away while it was told", async () => {
    const game = await savedGameOf(["Retry1", "Retry2"]);
    await sendAs(game.tokens[0] ?? "", "continue_game", { code: game.code });
    const linesLogged = watchConsole();
    const failing = vi.spyOn(env.DB, "prepare").mockImplementation(() => {
      throw new Error("away");
    });
    await env.ROOMS.getByName(game.id).refresh();
    failing.mockRestore();
    expect(linesLogged().length).toBeGreaterThan(0);

    await sendAs(game.tokens[1] ?? "", "continue_game", { code: game.code });
    await acceptAll(game.tokens);

    expect(await savedRoomRow(game.id)).toMatchObject({ state: "running" });
  });
});

describe("a saved test match", () => {
  it("has its bots in the room at once, and goes on when its person accepts", async () => {
    const game = await testRoomOf("TestGoesOn1", 3);
    const { token } = game;
    await closeWhileAway(game.id);

    const { reply } = await sendAs(token, "continue_game", { code: game.code });

    const room = roomOfReply(reply);
    expect([...room.players].sort()).toEqual(["Bot 1", "Bot 2", "TestGoesOn1"]);
    expect([...room.accepted].sort()).toEqual(["Bot 1", "Bot 2"]);
    expect(room.startQuestionEndsAt).not.toBeNull();
    await acceptAll([token]);
    expect(await savedRoomRow(game.id)).toMatchObject({ state: "running", size: 3, players: 3 });
  });

  it("is a saved game again when its person leaves the room", async () => {
    const game = await testRoomOf("TestLeaves1", 3);
    const { token } = game;
    await closeWhileAway(game.id);
    await sendAs(token, "continue_game", { code: game.code });

    await sendAs(token, "leave_room", { code: game.code });

    expect(await savedRoomRow(game.id)).toMatchObject({ state: "saved", players: 0, inRoom: 0 });
  });
});
