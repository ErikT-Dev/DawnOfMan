import { runInDurableObject } from "cloudflare:test";
import { env, exports } from "cloudflare:workers";
import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { databaseRows } from "./testing/databaseRows";
import { endMatchOnWaking } from "./testing/endMatchOnWaking";
import { makeGuestToken } from "./testing/makeGuestToken";
import { roomIdOf } from "./testing/roomIdOf";
import { roomOfReply } from "./testing/roomOfReply";
import { sendAs } from "./testing/sendAs";

const BOTS_PLAY_WITHIN_MS = 15_000;
const TEST_TIME_MS = 30_000;

const CONTENT_SCHEMA = v.exactOptional(v.record(v.string(), v.unknown()));
const MESSAGE_SCHEMA = v.object({
  type: v.string(),
  view: CONTENT_SCHEMA,
  room: CONTENT_SCHEMA,
});

type Answer = { readonly status: number; readonly text: string };
type OpenRoom = {
  readonly view: () => Readonly<Record<string, unknown>>;
  readonly room: () => Readonly<Record<string, unknown>>;
  readonly send: (message: Readonly<Record<string, unknown>>) => void;
};
type TestRoom = { readonly id: string; readonly code: string; readonly token: string };

async function requestTestRoom(
  body: unknown,
  authorization: string | null = `Bearer ${env.SITE_SECRET}`,
  method = "POST",
): Promise<Answer> {
  const response = await exports.default.fetch("https://dawn-of-man.test/site/test-rooms", {
    method,
    ...(authorization === null ? {} : { headers: { Authorization: authorization } }),
    ...(method === "POST" ? { body: JSON.stringify(body) } : {}),
  });
  return { status: response.status, text: await response.text() };
}

function intentOf(token: string, size: number): Readonly<Record<string, unknown>> {
  return { type: "create_test_room", protocolVersion: PROTOCOL_VERSION, token, size };
}

async function openRoom({ code, token }: TestRoom): Promise<OpenRoom> {
  const { webSocket } = await exports.default.fetch(
    `https://dawn-of-man.test/api/rooms/${code}/connect`,
    { headers: { Upgrade: "websocket", "Sec-WebSocket-Protocol": `dawn-of-man, ${token}` } },
  );
  const latest = new Map<string, Readonly<Record<string, unknown>>>();
  webSocket?.addEventListener("message", ({ data }) => {
    const { type, view, room } = v.parse(MESSAGE_SCHEMA, JSON.parse(String(data)));
    latest.set(type, view ?? room ?? {});
  });
  webSocket?.accept();
  return {
    view: () => latest.get("view") ?? {},
    room: () => latest.get("room_view") ?? {},
    send: (message) => {
      webSocket?.send(JSON.stringify({ protocolVersion: PROTOCOL_VERSION, token, ...message }));
    },
  };
}

async function testRoomOf(name: string, size: number): Promise<TestRoom> {
  const token = await makeGuestToken(name);
  const { text } = await requestTestRoom(intentOf(token, size));
  const { code } = roomOfReply(JSON.parse(text));
  return { id: await roomIdOf(code), code, token };
}

async function botActionsIn(id: string): Promise<number> {
  return runInDurableObject(env.ROOMS.getByName(id), (instance, { storage }) =>
    Number(
      storage.sql
        .exec("SELECT count(*) AS made FROM action_log WHERE action_id GLOB 'server:bot-*'")
        .one()["made"],
    ),
  );
}

async function giveThreeUnfinishedMatches(name: string): Promise<void> {
  await env.DB.batch(
    ["x", "y", "z"].flatMap((saved) => [
      env.DB.prepare(
        `INSERT INTO rooms (id, code, size, public, state, players, accepted, created_at)
VALUES (?1, ?1, 2, 0, 'saved', '[]', '[]', 0)`,
      ).bind(`${name}-${saved}`),
      env.DB.prepare(
        `INSERT INTO unfinished_matches (account_id, room_id)
SELECT id, ?1 FROM accounts WHERE username = ?2`,
      ).bind(`${name}-${saved}`, name),
    ]),
  );
}

describe("a test room", () => {
  it("starts at once with bots in the other seats and is noted for its person only", async () => {
    const { id, token } = await testRoomOf("Tester1", 4);
    const room = roomOfReply((await sendAs(token, "open_site")).reply);

    expect(room).toMatchObject({ state: "running", size: 4 });
    expect([...room.players].sort()).toEqual(["Bot 1", "Bot 2", "Bot 3", "Tester1"]);
    expect(
      await env.DB.prepare(
        `SELECT is_test, public, accepted,
(SELECT count(*) FROM unfinished_matches WHERE room_id = rooms.id) AS unfinished
FROM rooms WHERE id = ?`,
      )
        .bind(id)
        .first(),
    ).toEqual({ is_test: 1, public: 0, accepted: "[]", unfinished: 1 });
  });

  it(
    "has its bots play until it is the person's turn, again and again",
    { timeout: TEST_TIME_MS },
    async () => {
      const testRoom = await testRoomOf("Tester2", 2);
      const { id } = testRoom;
      const tab = await openRoom(testRoom);
      function isMyTurn(): boolean {
        const view = tab.view();
        return view["turn"] === view["seat"] && view["waitingChoice"] === null;
      }
      await expect.poll(isMyTurn, { timeout: BOTS_PLAY_WITHIN_MS }).toBe(true);
      const madeBefore = await botActionsIn(id);

      const { stateVersion } = tab.view();
      tab.send({ type: "end_turn", actionId: "mine", stateVersion });
      await expect.poll(async () => botActionsIn(id)).toBeGreaterThan(madeBefore);
      await expect.poll(isMyTurn, { timeout: BOTS_PLAY_WITHIN_MS }).toBe(true);

      expect(tab.view()["tribes"]).toMatchObject([{ isAway: false }, { isAway: false }]);
    },
  );

  it("plays a rematch its bots accept, whatever other matches the person has", async () => {
    const testRoom = await testRoomOf("Tester3", 3);
    await endMatchOnWaking(testRoom.id);
    await giveThreeUnfinishedMatches("Tester3");
    const tab = await openRoom(testRoom);

    tab.send({ type: "ask_rematch", actionId: "ask" });
    await expect.poll(() => tab.room()["rematchQuestionEndsAt"]).toEqual(expect.any(Number));
    expect(tab.room()["players"]).toMatchObject(
      expect.arrayContaining([
        expect.objectContaining({ username: "Bot 1", hasAccepted: true }),
        expect.objectContaining({ username: "Bot 2", hasAccepted: true }),
        expect.objectContaining({ username: "Tester3", hasAccepted: false }),
      ]),
    );
    tab.send({ type: "answer_rematch", actionId: "yes", answer: "yes" });

    await expect.poll(() => tab.room()["state"]).toBe("running");
  });

  it("is deleted when the person leaves it after the match", async () => {
    const { id, code, token } = await testRoomOf("Tester4", 3);
    await endMatchOnWaking(id);

    expect((await sendAs(token, "leave_room", { code })).status).toBe(200);

    expect(await env.DB.prepare("SELECT id FROM rooms WHERE id = ?").bind(id).first()).toBeNull();
  });
});

describe("a request for a test room", () => {
  it("is an unknown address without the site's secret, and changes nothing", async () => {
    const intent = intentOf(await makeGuestToken("Tester5"), 2);
    const before = await databaseRows();
    const unknown = { status: 404, text: "Not found" };

    expect(await requestTestRoom(intent, null)).toEqual(unknown);
    expect(await requestTestRoom(intent, "Bearer not-the-secret")).toEqual(unknown);
    expect(await requestTestRoom(null, undefined, "GET")).toEqual(unknown);
    expect(await databaseRows()).toEqual(before);
  });

  it("is refused with a reason when it is wrong or the person is busy, and changes nothing", async () => {
    const { token } = await testRoomOf("Tester6", 2);
    const free = await makeGuestToken("Tester7");
    const before = await databaseRows();
    const refused = [
      [intentOf(token, 2), "already_busy"],
      [intentOf("forged", 2), "invalid_token"],
      [{ ...intentOf(free, 2), token: undefined }, "not_logged_in"],
      [intentOf(free, 5), "malformed_message"],
      [{ ...intentOf(free, 2), type: "create_room" }, "unknown_action"],
      [{ ...intentOf(free, 2), protocolVersion: 1 }, "wrong_protocol_version"],
    ] as const;

    for (const [intent, reason] of refused) {
      const { status, text } = await requestTestRoom(intent);
      expect([status, JSON.parse(text)]).toMatchObject([400, { type: "rejected", reason }]);
    }
    expect(await databaseRows()).toEqual(before);
  });
});
