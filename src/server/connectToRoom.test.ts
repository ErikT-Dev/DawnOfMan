import { env, exports } from "cloudflare:workers";
import { describe, expect, it } from "vitest";
import { DAY_MS } from "./DAY_MS";
import { databaseRows } from "./testing/databaseRows";
import { makeGuestToken } from "./testing/makeGuestToken";
import { roomOfReply } from "./testing/roomOfReply";
import { sendAs } from "./testing/sendAs";
import { setLastUse } from "./testing/setLastUse";
import { startedMatch } from "./testing/startedMatch";
import { waitingRoom } from "./testing/waitingRoom";
import { watchConsole } from "./testing/watchConsole";
import { withoutServerTime } from "./testing/withoutServerTime";

const ACCEPT_WITHOUT_MATCH = `UPDATE rooms SET state = 'running', asked_at = NULL, accepted = (
  SELECT json_group_array(place.value ->> 'account') FROM json_each(rooms.players) AS place
) WHERE code = ?`;

async function openConnection(code: string, protocols: string | null): Promise<Response> {
  const headers: Record<string, string> = { Upgrade: "websocket" };
  if (protocols !== null) {
    headers["Sec-WebSocket-Protocol"] = protocols;
  }
  return exports.default.fetch(`https://dawn-of-man.test/api/rooms/${code}/connect`, { headers });
}

async function firstMessage(socket: WebSocket): Promise<unknown> {
  const message = new Promise<unknown>((resolve) => {
    socket.addEventListener("message", (event) => {
      resolve(JSON.parse(String(event.data)));
    });
  });
  socket.accept();
  return message;
}

async function requestRestart(code: string, authorization?: string): Promise<Response> {
  return exports.default.fetch(`https://dawn-of-man.test/site/room-codes/${code}/restart`, {
    method: "POST",
    headers: authorization === undefined ? {} : { Authorization: authorization },
  });
}

async function connectedSocket(code: string, token: string): Promise<WebSocket> {
  const { webSocket } = await openConnection(code, `dawn-of-man, ${token}`);
  if (webSocket === null) {
    throw new Error("the room did not open a connection");
  }
  return webSocket;
}

async function whenClosed(socket: WebSocket): Promise<void> {
  return new Promise((resolve) => {
    socket.addEventListener("close", () => {
      resolve();
    });
  });
}

describe("connecting to a room", () => {
  it("opens a player's connection to their match and sends them its view", async () => {
    const [code, token] = await startedMatch("Socket1", "Socket2");

    const response = await openConnection(code, `dawn-of-man, ${token}`);

    expect(response.status).toBe(101);
    expect(response.headers.get("Sec-WebSocket-Protocol")).toBe("dawn-of-man");
    const socket = response.webSocket;
    expect(socket).not.toBeNull();
    expect(socket === null ? null : await firstMessage(socket)).toMatchObject({ type: "view" });
    socket?.close();
  });

  it("refuses a missing, a forged and an expired token, and changes and logs nothing", async () => {
    const [code, token] = await startedMatch("Forged1", "Forged2");
    await setLastUse("Forged1", Date.now() - 90 * DAY_MS);
    const before = await databaseRows();
    const linesLogged = watchConsole();

    const answers = [
      await openConnection(code, null),
      await openConnection(code, `dawn-of-man, ${"0".repeat(64)}`),
      await openConnection(code, `dawn-of-man, ${token}`),
    ];

    expect(answers.map(({ status }) => status)).toEqual([401, 401, 401]);
    expect(await Promise.all(answers.map(async (answer) => answer.text()))).toEqual([
      "not_logged_in",
      "invalid_token",
      "not_logged_in",
    ]);
    expect(await databaseRows()).toEqual(before);
    expect(linesLogged()).toEqual([]);
  });

  it("finishes a start that stopped before the room had its match", async () => {
    const [, second = ""] = await waitingRoom(2, ["Stalled1", "Stalled2"]);
    const { code } = roomOfReply((await sendAs(second, "open_site")).reply);
    await env.DB.prepare(ACCEPT_WITHOUT_MATCH).bind(code).run();

    const socket = await connectedSocket(code, second);

    expect(await firstMessage(socket)).toMatchObject({ type: "view" });
    socket.close();
    expect(roomOfReply((await sendAs(second, "open_site")).reply)).toMatchObject({
      state: "running",
      accepted: [],
    });
  });

  it("answers a code that no room has as an unknown address", async () => {
    const token = await makeGuestToken("Lost");

    const response = await openConnection("ZZZZZZ", `dawn-of-man, ${token}`);

    expect(response.status).toBe(404);
  });

  it("asks for a WebSocket when the request is not one", async () => {
    const response = await exports.default.fetch(
      "https://dawn-of-man.test/api/rooms/ABCDEF/connect",
    );

    expect(response.status).toBe(426);
  });
});

describe("restarting a room", () => {
  it("closes the room's connections and keeps its match for the people who run the site", async () => {
    const [code, token] = await startedMatch("Restart1", "Restart2");
    const before = await connectedSocket(code, token);
    const viewBefore = await firstMessage(before);
    const closed = whenClosed(before);

    const response = await requestRestart(code, `Bearer ${env.SITE_SECRET}`);

    expect(response.status).toBe(204);
    await closed;
    const after = await connectedSocket(code, token);
    expect(withoutServerTime(await firstMessage(after))).toEqual(withoutServerTime(viewBefore));
    after.close();
  });

  it("answers a restart without the site's secret as an unknown address", async () => {
    const [code] = await startedMatch("Unrestarted1", "Unrestarted2");

    const withoutSecret = await requestRestart(code);
    const withWrongSecret = await requestRestart(code, "Bearer not-the-secret");

    expect(withoutSecret.status).toBe(404);
    expect(withWrongSecret.status).toBe(404);
  });

  it("answers a restart of a code that no room has as an unknown address", async () => {
    const response = await requestRestart("ZZZZZZ", `Bearer ${env.SITE_SECRET}`);

    expect(response.status).toBe(404);
  });
});
