import { evictDurableObject, runInDurableObject } from "cloudflare:test";
import { env, exports } from "cloudflare:workers";
import * as v from "valibot";
import { describe, expect, it, vi } from "vitest";
import { CLIENT_ACTION_ID_SCHEMA } from "../shared/CLIENT_ACTION_ID_SCHEMA";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { ACCOUNT_ID_SCHEMA } from "../shared/ACCOUNT_ID_SCHEMA";
import { noteChatPlayers } from "./noteChatPlayers";
import type { RoomPlace } from "./RoomPlace";
import type { RoomSql } from "./RoomSql";
import { roomConnectionRequest } from "./roomConnectionRequest";
import { SESSION_TOKEN_SCHEMA } from "./SESSION_TOKEN_SCHEMA";
import { takeChatRequest } from "./takeChatRequest";
import { roomIdOf } from "./testing/roomIdOf";
import { roomOfReply } from "./testing/roomOfReply";
import { sendAs } from "./testing/sendAs";
import { waitingRoom } from "./testing/waitingRoom";

const ANN = v.parse(ACCOUNT_ID_SCHEMA, "ann");
const BOB = v.parse(ACCOUNT_ID_SCHEMA, "bob");
const TOKEN = v.parse(SESSION_TOKEN_SCHEMA, "ann-token");
const ICON = { picture: "owl", color: "#ffffff", background: "#1a1a1a" } as const;
const PLACES: ReadonlyArray<RoomPlace> = [
  { account: ANN, username: "Ann", icon: ICON },
  { account: BOB, username: "Bob", icon: ICON },
];
const TOO_MANY_REJECTIONS = 4005;

type RoomTab = {
  readonly received: ReadonlyArray<unknown>;
  readonly send: (message: Readonly<Record<string, unknown>>) => void;
  readonly closed: Promise<number>;
  readonly close: () => void;
};

type ChatRoom = {
  readonly id: string;
  readonly code: string;
  readonly tokens: ReadonlyArray<string>;
  readonly tabs: readonly [RoomTab, RoomTab];
};

type StorageDouble = { readonly steps: ReadonlyArray<string>; readonly rowsWritten: number };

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
    send: (message) => {
      socket.send(JSON.stringify({ protocolVersion: PROTOCOL_VERSION, token, ...message }));
    },
    closed,
    close: () => {
      socket.close(1000, "done");
    },
  };
}

async function chatRoom(first: string, second: string): Promise<ChatRoom> {
  const tokens = await waitingRoom(3, [first, second]);
  const [firstToken = "", secondToken = ""] = tokens;
  const { code } = roomOfReply((await sendAs(firstToken, "open_site")).reply);
  const tabs = [await openRoomTab(code, firstToken), await openRoomTab(code, secondToken)] as const;
  return { id: await roomIdOf(code), code, tokens, tabs };
}

async function answerTo(
  tab: RoomTab,
  message: Readonly<Record<string, unknown>>,
): Promise<unknown> {
  const before = tab.received.length;
  tab.send({ actionId: crypto.randomUUID(), ...message });
  function answers(): ReadonlyArray<unknown> {
    return tab.received.slice(before).filter((received) => {
      return JSON.stringify(received).includes('"actionId"');
    });
  }
  await expect.poll(() => answers().length).toBe(1);
  return answers()[0];
}

function messagesOf({ received }: RoomTab, type: string): ReadonlyArray<unknown> {
  return received.filter((message) => JSON.stringify(message).startsWith(`{"type":"${type}"`));
}

async function letTimePass(id: string): Promise<void> {
  await runInDurableObject(env.ROOMS.getByName(id), (instance, { storage }) => {
    storage.sql.exec("UPDATE chat_messages SET sent_at = sent_at - 2000");
  });
}

async function sendWithStorageDouble(
  roomName: string,
  insert: "works" | "fails",
): Promise<StorageDouble> {
  const stub = env.ROOMS.getByName(roomName);
  await stub.startMatch([ANN, BOB]);
  const { webSocket } = await stub.fetch(roomConnectionRequest(BOB, TOKEN));
  webSocket?.accept();
  return runInDurableObject(stub, (instance, state) => {
    const { sql } = state.storage;
    noteChatPlayers(sql, PLACES);
    const steps: string[] = [];
    const cursors: Array<{ readonly rowsWritten: number }> = [];
    const double: RoomSql = {
      exec: (query, ...bindings) => {
        if (query.startsWith("INSERT INTO chat_messages")) {
          steps.push("saved");
          if (insert === "fails") {
            throw new Error("the storage is away");
          }
        }
        const cursor = sql.exec(query, ...bindings);
        cursors.push(cursor);
        return cursor;
      },
    };
    const connections = state.getWebSockets("bob");
    for (const connection of connections) {
      vi.spyOn(connection, "send").mockImplementation(() => {
        steps.push("sent");
      });
    }
    const request = {
      type: "send_chat",
      protocolVersion: PROTOCOL_VERSION,
      token: TOKEN,
      actionId: v.parse(CLIENT_ACTION_ID_SCHEMA, "hello-1"),
      text: "hello",
    } as const;
    try {
      takeChatRequest({ sql: double, connections }, ANN, request, Date.now());
    } catch {
      steps.push("failed");
    }
    return { steps, rowsWritten: cursors.reduce((sum, cursor) => sum + cursor.rowsWritten, 0) };
  });
}

describe("a chat message", () => {
  it("is saved as one row before it is sent to anyone", async () => {
    expect(await sendWithStorageDouble("chat-saved", "works")).toEqual({
      steps: ["saved", "sent"],
      rowsWritten: 1,
    });
  });

  it("is sent to nobody when it cannot be saved", async () => {
    expect(await sendWithStorageDouble("chat-lost", "fails")).toEqual({
      steps: ["saved", "failed"],
      rowsWritten: 0,
    });
  });

  it("is not doubled when it is sent again, also after the room slept", async () => {
    const { id, tabs } = await chatRoom("Twice1", "Twice2");
    const message = { type: "send_chat", actionId: "same", text: " hi\n" };
    const first = await answerTo(tabs[0], message);
    expect(first).toMatchObject({ type: "chat_sent", message: { username: "Twice1", text: "hi" } });
    await evictDurableObject(env.ROOMS.getByName(id), { webSockets: "hibernate" });

    expect(await answerTo(tabs[0], message)).toEqual(first);
    expect(await answerTo(tabs[0], { type: "send_chat", text: "too soon" })).toMatchObject({
      type: "chat_refused",
      reason: "chat_too_fast",
    });
    await answerTo(tabs[1], { type: "send_chat", actionId: "same", text: "hello" });

    expect(messagesOf(tabs[1], "chat")).toMatchObject([{ message: { text: "hi" } }]);
    expect(messagesOf(tabs[0], "chat")).toMatchObject([{ message: { text: "hello" } }]);
  });

  it("says how long to wait when it comes too soon", async () => {
    const { tabs } = await chatRoom("Fast1", "Fast2");
    await answerTo(tabs[0], { type: "send_chat", text: "one" });
    const refused = v.parse(
      v.object({ canSendAgainAfterMs: v.number() }),
      await answerTo(tabs[0], { type: "send_chat", text: "two" }),
    );
    expect(refused.canSendAgainAfterMs).toBeGreaterThan(0);
    expect(refused.canSendAgainAfterMs).toBeLessThanOrEqual(2000);
  });
});

describe("the chat a player reads on connecting", () => {
  it("starts when they joined last, leaves out who they muted, and names no account", async () => {
    const { id, code, tokens, tabs } = await chatRoom("Reads1", "Reads2");
    const [, second = ""] = tokens;
    await answerTo(tabs[0], { type: "send_chat", text: "before" });
    await sendAs(second, "leave_room", { code });
    await sendAs(second, "join_room", { code });
    await letTimePass(id);
    await answerTo(tabs[0], { type: "send_chat", text: "after" });

    const again = await openRoomTab(code, second);
    await expect.poll(() => messagesOf(again, "chat_history").length).toBe(1);
    expect(messagesOf(again, "chat_history")).toMatchObject([
      { messages: [{ from: 1, username: "Reads1", text: "after" }], muted: [] },
    ]);
    expect(await answerTo(again, { type: "mute", player: 1 })).toMatchObject({ type: "accepted" });
    const muting = await openRoomTab(code, second);
    await expect.poll(() => messagesOf(muting, "chat_history").length).toBe(1);
    expect(messagesOf(muting, "chat_history")).toMatchObject([{ messages: [], muted: [1] }]);
    await answerTo(muting, { type: "unmute", player: 1 });
    expect(messagesOf(muting, "chat_history").at(-1)).toMatchObject({
      messages: [{ text: "after" }],
      muted: [],
    });

    const { results } = await env.DB.prepare("SELECT id FROM accounts").all();
    const shown = JSON.stringify([tabs[0].received, again.received, muting.received]);
    expect(results.filter((row) => shown.includes(String(row["id"])))).toEqual([]);
  });
});

describe("a chat request from a hostile client", () => {
  it("is refused with a reason, changes nothing and counts toward the 30 refused", async () => {
    const { id, tabs } = await chatRoom("Bad1", "Bad2");
    const [tab, other] = tabs;
    const refusals = [
      [{ type: "mute", player: 1 }, "cannot_mute"],
      [{ type: "mute", player: 99 }, "cannot_mute"],
      [{ type: "send_chat", text: "x", token: "f".repeat(64) }, "invalid_token"],
      [{ type: "send_chat", text: " " }, "message_empty"],
    ] as const;
    for (const [message, reason] of refusals) {
      expect(await answerTo(tab, message)).toMatchObject({ reason });
    }
    tab.send({ type: "send_chat", text: "no action id" });
    tab.send({ type: "mute", actionId: "m", player: "Bad2" });
    await expect.poll(() => messagesOf(tab, "rejected").length).toBe(5);
    for (let sent = 6; sent < 30; sent += 1) {
      tab.send({ type: "send_chat", actionId: `empty-${sent}`, text: "" });
    }

    expect(await tab.closed).toBe(TOO_MANY_REJECTIONS);
    expect(messagesOf(other, "chat")).toEqual([]);
    const kept = await runInDurableObject(env.ROOMS.getByName(id), (instance, { storage }) =>
      storage.sql
        .exec(
          "SELECT (SELECT count(*) FROM chat_messages) + (SELECT count(*) FROM chat_mutes) AS n",
        )
        .one(),
    );
    expect(kept).toEqual({ n: 0 });
  });
});
