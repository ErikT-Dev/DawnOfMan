import { env, exports } from "cloudflare:workers";
import { describe, expect, it, vi } from "vitest";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { endOfUtcDay } from "./endOfUtcDay";
import { sha256Hex } from "./sha256Hex";
import { databaseRows } from "./testing/databaseRows";
import { makeGuestToken } from "./testing/makeGuestToken";
import { givePassword } from "./testing/givePassword";
import { linkTokensTo } from "./testing/linkTokensTo";
import { rejectedReply } from "./testing/rejectedReply";
import { roomOfReply } from "./testing/roomOfReply";
import { sendAs } from "./testing/sendAs";
import { sendSiteIntent } from "./testing/sendSiteIntent";
import { startedMatch } from "./testing/startedMatch";
import { waitingRoom } from "./testing/waitingRoom";

const LOGGED_OUT = { type: "logged_out", protocolVersion: PROTOCOL_VERSION };

type OpenSocket = {
  readonly socket: WebSocket;
  readonly messages: ReadonlyArray<string>;
  readonly closeCodes: ReadonlyArray<number>;
};

async function openRoomSocket(code: string, token: string): Promise<OpenSocket> {
  const { webSocket } = await exports.default.fetch(
    `https://dawn-of-man.test/api/rooms/${code}/connect`,
    { headers: { Upgrade: "websocket", "Sec-WebSocket-Protocol": `dawn-of-man, ${token}` } },
  );
  if (webSocket === null) {
    throw new Error("the room did not open a connection");
  }
  const messages: string[] = [];
  const closeCodes: number[] = [];
  webSocket.addEventListener("message", (event) => {
    messages.push(String(event.data));
  });
  webSocket.addEventListener("close", (event) => {
    closeCodes.push(event.code);
  });
  webSocket.accept({ allowHalfOpen: true });
  await vi.waitFor(() => {
    expect(messages.length).toBeGreaterThan(0);
  });
  return { socket: webSocket, messages, closeCodes };
}

async function register(username: string): Promise<void> {
  await env.DB.prepare("UPDATE accounts SET registered = 1 WHERE username = ?")
    .bind(username)
    .run();
}

async function addLogin(username: string, token: string): Promise<void> {
  await env.DB.prepare(
    "INSERT INTO logins (token_hash, account_id, last_used_at) SELECT ?1, id, ?2 FROM accounts WHERE username = ?3",
  )
    .bind(await sha256Hex(token), endOfUtcDay(Date.now()), username)
    .run();
}

async function replayOf(code: string): Promise<string | null> {
  const id = await env.DB.prepare("SELECT id FROM rooms WHERE code = ?").bind(code).first("id");
  return env.ROOMS.getByName(String(id)).replay();
}

describe("logging out as a guest", () => {
  it("ends the login for good and keeps when the account was last used", async () => {
    const token = await makeGuestToken("Leaver");

    const { status, reply } = await sendAs(token, "log_out");

    expect(status).toBe(200);
    expect(reply).toEqual(LOGGED_OUT);
    expect((await sendAs(token, "open_site")).reply).toEqual(rejectedReply("invalid_token"));
    const account = await env.DB.prepare(
      "SELECT token_hash, last_used_at FROM accounts WHERE username = 'Leaver'",
    ).first();
    expect(account?.["last_used_at"]).toBe(endOfUtcDay(Date.now()));
    expect(account?.["token_hash"]).not.toBe(await sha256Hex(token));
  });

  it("leaves the room the guest waits in, ends its asking and keeps the others in order", async () => {
    const [, second = "", third = ""] = await waitingRoom(3, ["Stay1", "Quit2", "Stay3"]);
    await sendAs(third, "answer_start", { answer: "yes" });

    await sendAs(second, "log_out");

    expect(roomOfReply((await sendAs(third, "open_site")).reply)).toMatchObject({
      state: "waiting",
      players: ["Stay1", "Stay3"],
      startQuestionEndsAt: null,
      accepted: [],
    });
  });

  it("closes the waiting room its last player leaves", async () => {
    const [only = ""] = await waitingRoom(2, ["Lonely"]);
    const { code } = roomOfReply((await sendAs(only, "open_site")).reply);

    await sendAs(only, "log_out");

    const room = await env.DB.prepare("SELECT id FROM rooms WHERE code = ?").bind(code).first();
    expect(room).toBeNull();
  });

  it("closes the connection to a running match and keeps the seat", async () => {
    const [code, token] = await startedMatch("Seated1", "Seated2");
    const connection = await openRoomSocket(code, token);

    await sendAs(token, "log_out");

    await vi.waitFor(() => {
      expect(connection.closeCodes).toEqual([4001]);
    });
    const players = await env.DB.prepare("SELECT players FROM rooms WHERE code = ?")
      .bind(code)
      .first("players");
    expect(players).toContain("Seated1");
  });
});

describe("logging out as a registered user", () => {
  it("ends the login only in that browser and closes only its connection", async () => {
    const [code, token] = await startedMatch("Regular1", "Regular2");
    await register("Regular1");
    const otherToken = "b".repeat(64);
    await addLogin("Regular1", otherToken);
    const connection = await openRoomSocket(code, token);
    const otherConnection = await openRoomSocket(code, otherToken);

    expect((await sendAs(token, "log_out")).reply).toEqual(LOGGED_OUT);

    await vi.waitFor(() => {
      expect(connection.closeCodes).toEqual([4001]);
    });
    expect((await sendAs(token, "open_site")).reply).toEqual(rejectedReply("invalid_token"));
    expect(roomOfReply((await sendAs(otherToken, "open_site")).reply)).toMatchObject({
      code,
      state: "running",
    });
    expect(otherConnection.closeCodes).toEqual([]);
    otherConnection.socket.close();
  });

  it("answers nothing more on a connection whose login ended", async () => {
    const [code, token] = await startedMatch("Silent1", "Silent2");
    const { socket, messages, closeCodes } = await openRoomSocket(code, token);
    await sendAs(token, "log_out");
    await vi.waitFor(() => {
      expect(closeCodes).toEqual([4001]);
    });
    const received = messages.length;
    const before = await replayOf(code);

    socket.send(
      JSON.stringify({
        type: "end_turn",
        protocolVersion: PROTOCOL_VERSION,
        token,
        actionId: "late",
        stateVersion: 1,
      }),
    );
    socket.close();

    await sendAs(token, "open_site");
    expect(messages).toHaveLength(received);
    expect(await replayOf(code)).toBe(before);
  });

  it("keeps the place in a waiting room", async () => {
    const [first = "", second = ""] = await waitingRoom(3, ["Patient1", "Patient2"]);
    await register("Patient2");

    await sendAs(second, "log_out");

    expect(roomOfReply((await sendAs(first, "open_site")).reply).players).toEqual([
      "Patient1",
      "Patient2",
    ]);
  });
});

describe("logging out without a login of one's own", () => {
  it.each([
    ["no token", {}, "not_logged_in"],
    ["a forged token", { token: "f".repeat(64) }, "invalid_token"],
    ["an empty token", { token: "" }, "malformed_message"],
    ["a token that is not text", { token: 42 }, "malformed_message"],
  ])("answers %s with its reason and changes nothing", async (situation, fields, reason) => {
    await makeGuestToken(`Seen ${reason.slice(0, 3)} ${situation.slice(0, 8)}`.trim());
    const before = await databaseRows();

    const { status, reply } = await sendSiteIntent({
      ...fields,
      type: "log_out",
      protocolVersion: PROTOCOL_VERSION,
    });

    expect(status).toBe(400);
    expect(reply).toEqual(rejectedReply(reason));
    expect(await databaseRows()).toEqual(before);
  });

  it("ends only the login whose token is sent", async () => {
    const [annToken, bobToken] = await Promise.all([
      makeGuestToken("OwnToken"),
      makeGuestToken("OtherToken"),
    ]);

    await sendAs(bobToken, "log_out");

    expect((await sendAs(annToken, "open_site")).reply).toMatchObject({ type: "site_view" });
  });
});

describe("the connection to a running match", () => {
  it("closes when the account is deleted, and the match goes on", async () => {
    const [code, token] = await startedMatch("Ender", "Stayer");
    await register("Ender");
    const password = await givePassword("Ender");
    const connection = await openRoomSocket(code, token);

    await sendAs(token, "delete_account", { password });

    await vi.waitFor(() => {
      expect(connection.closeCodes).toEqual([4001]);
    });
    const room = await env.DB.prepare("SELECT state FROM rooms WHERE code = ?").bind(code).first();
    expect(room).toEqual({ state: "running" });
  });

  it("closes when a reset link sets a new password", async () => {
    const [code, token] = await startedMatch("Resetter", "Onlooker");
    const email = "rejoiner@example.com";
    await env.DB.prepare(
      `UPDATE accounts SET registered = 1, email = ?1, email_key = ?1, email_confirmed = 1
WHERE username = 'Resetter'`,
    )
      .bind(email)
      .run();
    const connection = await openRoomSocket(code, token);
    await sendAs(token, "request_reset", { email });
    const [linkToken] = await linkTokensTo(email, "reset");

    const { reply } = await sendAs(token, "reset_password", {
      linkToken,
      password: "new-password",
    });

    expect(reply).toMatchObject({ type: "logged_in", view: { room: { code } } });
    await vi.waitFor(() => {
      expect(connection.closeCodes).toEqual([4001]);
    });
  });
});
