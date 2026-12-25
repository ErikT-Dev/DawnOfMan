import { evictDurableObject, runInDurableObject } from "cloudflare:test";
import { env, exports } from "cloudflare:workers";
import { afterEach, describe, expect, it } from "vitest";
import { attachmentOf } from "./attachmentOf";
import { endOfUtcDay } from "./endOfUtcDay";
import { runDailyCleanup } from "./runDailyCleanup";
import { answerInTab } from "./testing/answerInTab";
import { matchEndedOnWaking } from "./testing/matchEndedOnWaking";
import { roomIdOf } from "./testing/roomIdOf";
import { roomOfReply } from "./testing/roomOfReply";
import type { RoomTab } from "./testing/RoomTab";
import { roomTabOf } from "./testing/roomTabOf";
import { sendAs } from "./testing/sendAs";
import { testRoomOf } from "./testing/testRoomOf";
import { waitingRoom } from "./testing/waitingRoom";

const HELLO = { type: "send_chat", text: "hello" };
const ASK = { type: "ask_rematch" };
const SITE_MESSAGES_PER_DAY = 2000;

type ChatRoom = { readonly id: string; readonly tabs: readonly [RoomTab, RoomTab] };

async function openRoomTab(code: string, token: string): Promise<RoomTab> {
  const { webSocket } = await exports.default.fetch(
    `https://dawn-of-man.test/api/rooms/${code}/connect`,
    { headers: { Upgrade: "websocket", "Sec-WebSocket-Protocol": `dawn-of-man, ${token}` } },
  );
  if (webSocket === null) {
    throw new Error("the room did not open a connection");
  }
  const tab = roomTabOf(webSocket, token);
  webSocket.accept();
  return tab;
}

async function chatRoom(first: string, second: string): Promise<ChatRoom> {
  const tokens = await waitingRoom(3, [first, second]);
  const [firstToken = "", secondToken = ""] = tokens;
  const { code } = roomOfReply((await sendAs(firstToken, "open_site")).reply);
  const tabs = [await openRoomTab(code, firstToken), await openRoomTab(code, secondToken)] as const;
  return { id: await roomIdOf(code), tabs };
}

async function noteMessages(messages: number, dayEndsAt = endOfUtcDay(Date.now())): Promise<void> {
  await env.DB.prepare("INSERT INTO chat_days (day_ends_at, messages) VALUES (?, ?)")
    .bind(dayEndsAt, messages)
    .run();
}

async function messagesNoted(): Promise<ReadonlyArray<unknown>> {
  const { results } = await env.DB.prepare(
    "SELECT messages FROM chat_days ORDER BY day_ends_at",
  ).all();
  return results.map(({ messages }) => messages);
}

async function messagesKeptIn(id: string): Promise<unknown> {
  return runInDurableObject(env.ROOMS.getByName(id), (instance, { storage }) =>
    storage.sql.exec("SELECT count(*) AS kept FROM chat_messages").one(),
  );
}

async function movePausesBack(id: string, byMs: number): Promise<void> {
  await runInDurableObject(env.ROOMS.getByName(id), (instance, state) => {
    for (const connection of state.getWebSockets()) {
      const attachment = attachmentOf(connection);
      connection.serializeAttachment({
        ...attachment,
        mutedAt: attachment.mutedAt === null ? null : attachment.mutedAt - byMs,
      });
    }
  });
}

afterEach(async () => {
  await env.DB.prepare("DELETE FROM chat_days").run();
});

describe("the chat messages of the day on the site", () => {
  it("are one row, and only one of two rooms sends the last one", async () => {
    await noteMessages(SITE_MESSAGES_PER_DAY - 1);
    const rooms = [await chatRoom("Last1", "Last2"), await chatRoom("Last3", "Last4")];

    const answers = await Promise.all(rooms.map(async ({ tabs }) => answerInTab(tabs[0], HELLO)));

    expect(answers).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ type: "chat_sent" }),
        expect.objectContaining({ type: "chat_refused", reason: "site_daily_cap" }),
      ]),
    );
    const kept = await Promise.all(rooms.map(async ({ id }) => messagesKeptIn(id)));
    expect(kept).toEqual(expect.arrayContaining([{ kept: 0 }, { kept: 1 }]));
    expect(await messagesNoted()).toEqual([SITE_MESSAGES_PER_DAY]);
  });

  it("count only messages that are sent, also when two come at once", async () => {
    await noteMessages(SITE_MESSAGES_PER_DAY, Date.now() - 1);
    const { id, tabs } = await chatRoom("Once1", "Once2");
    const [tab] = tabs;

    tab.send({ ...HELLO, actionId: "first" });
    tab.send({ ...HELLO, actionId: "first" });
    tab.send({ ...HELLO, actionId: "second" });
    await expect
      .poll(() => tab.received.filter((message) => JSON.stringify(message).includes('"actionId"')))
      .toMatchObject([
        { type: "chat_sent", actionId: "first" },
        { type: "chat_sent", actionId: "first" },
        { reason: "chat_too_fast", actionId: "second" },
      ]);

    expect(await messagesKeptIn(id)).toEqual({ kept: 1 });
    expect(await messagesNoted()).toEqual([SITE_MESSAGES_PER_DAY, 1]);
    await runDailyCleanup(env, Date.now());
    expect(await messagesNoted()).toEqual([1]);
  });

  it("do not count those of a test room", async () => {
    await noteMessages(SITE_MESSAGES_PER_DAY);
    const { code, token } = await testRoomOf("Tester1", 2);
    const tab = await openRoomTab(code, token);

    expect(await answerInTab(tab, HELLO)).toMatchObject({ type: "chat_sent" });

    expect(await messagesNoted()).toEqual([SITE_MESSAGES_PER_DAY]);
  });

  it("refuse a message as not saved while the database is away", async () => {
    const { id, tabs } = await chatRoom("Away1", "Away2");
    await env.DB.prepare("ALTER TABLE chat_days RENAME TO chat_days_away").run();

    const answer = await answerInTab(tabs[0], HELLO);
    await env.DB.prepare("ALTER TABLE chat_days_away RENAME TO chat_days").run();

    expect(answer).toMatchObject({ type: "rejected", reason: "not_saved" });
    expect(await messagesKeptIn(id)).toEqual({ kept: 0 });
    expect(await answerInTab(tabs[0], HELLO)).toMatchObject({ type: "chat_sent" });
  });
});

describe("the pause between the requests of a connection", () => {
  it("lasts 2 seconds from the last accepted mute, also after the room slept", async () => {
    const { id, tabs } = await chatRoom("Mutes1", "Mutes2");
    const mute = { type: "mute", player: 2 };
    expect(await answerInTab(tabs[0], { type: "mute", player: 99 })).toMatchObject({
      reason: "cannot_mute",
    });
    expect(await answerInTab(tabs[0], mute)).toMatchObject({ type: "accepted" });
    await evictDurableObject(env.ROOMS.getByName(id), { webSockets: "hibernate" });

    const unmute = { type: "unmute", player: 2 };
    expect(await answerInTab(tabs[0], unmute)).toMatchObject({ reason: "too_fast" });
    expect(await answerInTab(tabs[1], { type: "mute", player: 1 })).toMatchObject({
      type: "accepted",
    });
    await movePausesBack(id, 2000);

    expect(await answerInTab(tabs[0], unmute)).toMatchObject({ type: "accepted" });
  });

  it("holds for rematch questions, but not for their answers", async () => {
    const { code, tokens } = await matchEndedOnWaking("Asks1", "Asks2");
    const tab = await openRoomTab(code, tokens[0]);
    expect(await answerInTab(tab, ASK)).toMatchObject({ type: "accepted" });
    expect(await answerInTab(tab, { type: "answer_rematch", answer: "no" })).toMatchObject({
      type: "accepted",
    });

    expect(await answerInTab(tab, ASK)).toMatchObject({ reason: "too_fast" });
  });
});
