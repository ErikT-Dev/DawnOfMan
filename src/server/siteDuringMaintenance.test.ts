import { env, exports } from "cloudflare:workers";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { answerInTab } from "./testing/answerInTab";
import { databaseRows } from "./testing/databaseRows";
import { makeGuestToken } from "./testing/makeGuestToken";
import { matchEndedOnWaking } from "./testing/matchEndedOnWaking";
import { rejectedReply } from "./testing/rejectedReply";
import type { RoomTab } from "./testing/RoomTab";
import { roomTabOf } from "./testing/roomTabOf";
import { runningMatchOf } from "./testing/runningMatchOf";
import { savedRoomRow } from "./testing/savedRoomRow";
import { watchConsole } from "./testing/watchConsole";

const SITE = "https://dawn-of-man.test";
const MAINTENANCE = 4009;
const PASS_LASTS_MS = 12 * 60 * 60 * 1000;
const CLOSED = { status: 400, reply: rejectedReply("maintenance") };
const LISTS = "/api/players-online/connect";

type Headers = Readonly<Record<string, string>>;
type Answer = { readonly status: number; readonly reply: unknown };

const SECRET: Headers = { Authorization: `Bearer ${env.SITE_SECRET}` };

async function switchTo(isUnderMaintenance: boolean): Promise<void> {
  const { status } = await exports.default.fetch(`${SITE}/site/maintenance`, {
    method: "POST",
    headers: SECRET,
    body: JSON.stringify({ isUnderMaintenance }),
  });
  expect(status).toBe(200);
}

async function askForPass(headers: Headers = SECRET): Promise<Response> {
  return exports.default.fetch(`${SITE}/site/maintenance-pass`, { method: "POST", headers });
}

async function passCookie(): Promise<Headers> {
  const cookie = (await askForPass()).headers.get("Set-Cookie") ?? "";
  return { Cookie: `theme=dark; ${cookie.split(";")[0] ?? ""}` };
}

async function post(body: unknown, headers: Headers = {}): Promise<Answer> {
  const response = await exports.default.fetch(`${SITE}/api/site`, {
    method: "POST",
    headers,
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
  return { status: response.status, reply: await response.json() };
}

function openSite(token: string): Readonly<Record<string, unknown>> {
  return { type: "open_site", protocolVersion: PROTOCOL_VERSION, token };
}

async function connect(path: string, token: string, headers: Headers = {}): Promise<Response> {
  return exports.default.fetch(`${SITE}${path}`, {
    headers: {
      ...headers,
      Upgrade: "websocket",
      "Sec-WebSocket-Protocol": `dawn-of-man, ${token}`,
    },
  });
}

async function openTab(path: string, token: string, headers: Headers = {}): Promise<RoomTab> {
  const { webSocket } = await connect(path, token, headers);
  if (webSocket === null) {
    throw new Error("the site did not open a connection");
  }
  const tab = roomTabOf(webSocket, token);
  webSocket.accept();
  return tab;
}

async function openKeptTab(path: string, token: string, headers: Headers = {}): Promise<RoomTab> {
  const tab = await openTab(path, token, headers);
  await expect.poll(() => tab.received.length).toBeGreaterThan(0);
  return tab;
}

async function readStatus(headers: Headers = {}): Promise<unknown> {
  return (await exports.default.fetch(`${SITE}/api/site-status`, { headers })).json();
}

beforeEach(async () => {
  await env.DB.prepare("DELETE FROM maintenance").run();
});

afterEach(async () => {
  vi.restoreAllMocks();
  await env.DB.batch([
    env.DB.prepare("UPDATE accounts SET room_id = NULL"),
    env.DB.prepare("DELETE FROM rooms"),
    env.DB.prepare("DELETE FROM maintenance"),
  ]);
});

describe("the site during maintenance", () => {
  it("refuses everything sent to it before it looks at it, and changes nothing", async () => {
    const token = await makeGuestToken("Refused");
    await switchTo(true);
    const before = await databaseRows();
    const intents = ["open_site", "make_guest", "log_in", "create_room", "open_history", "nothing"];

    for (const type of intents) {
      expect(await post({ type, protocolVersion: PROTOCOL_VERSION, token })).toEqual(CLOSED);
    }
    expect(await post({ ...openSite("f".repeat(64)) })).toEqual(CLOSED);
    expect(await post({ type: "open_site", protocolVersion: 1 })).toEqual(CLOSED);
    expect(await post("not json")).toEqual(CLOSED);
    expect(await databaseRows()).toEqual(before);
  });

  it("closes every open page, and one that connects again hears nothing else", async () => {
    const token = await makeGuestToken("Browses");
    const open = await openKeptTab(LISTS, token);

    await switchTo(true);

    expect(await open.closed).toBe(MAINTENANCE);
    const again = await openTab(LISTS, token, { "X-Site-Maintenance-Pass": "true" });
    expect(await again.closed).toBe(MAINTENANCE);
    expect(again.received).toEqual([]);
  });

  it("closes the matches also when the open pages cannot be told", async () => {
    const match = await runningMatchOf(["Untold1", "Untold2"]);
    const linesLogged = watchConsole();
    vi.spyOn(env.PLAYERS_ONLINE, "getByName").mockImplementationOnce(() => {
      throw new Error("away");
    });

    await switchTo(true);

    expect(linesLogged().length).toBeGreaterThan(0);
    expect(await savedRoomRow(match.id)).toMatchObject({ state: "saved" });
  });

  it("opens no connection to a room, and an ended room takes no chat, mute or rematch", async () => {
    const { code, tokens } = await matchEndedOnWaking("Ended1", "Ended2");
    const path = `/api/rooms/${code}/connect`;
    const pass = await passCookie();
    const first = await openKeptTab(path, tokens[0]);
    const second = await openKeptTab(path, tokens[1], pass);
    await switchTo(true);
    const heardBefore = second.received.length;

    for (const message of [
      { type: "send_chat", text: "hello" },
      { type: "mute", player: 2 },
      { type: "ask_rematch" },
    ]) {
      expect(await answerInTab(first, message)).toMatchObject({ reason: "maintenance" });
    }
    expect(second.received).toHaveLength(heardBefore);
    const refused = await connect(path, tokens[0]);
    expect([refused.status, refused.webSocket]).toEqual([503, null]);
    expect(await answerInTab(second, { type: "send_chat", text: "checking" })).toMatchObject({
      type: "chat_sent",
    });
  });

  it("works as before once maintenance is off", async () => {
    const token = await makeGuestToken("Returns");
    await switchTo(true);
    expect(await readStatus()).toEqual({ isUnderMaintenance: true });

    await switchTo(false);

    expect(await readStatus()).toEqual({ isUnderMaintenance: false });
    expect(await post(openSite(token))).toMatchObject({ reply: { type: "site_view" } });
    await openKeptTab(LISTS, token);
  });
});

describe("the pass for using the site during maintenance", () => {
  it("is an unknown address without the site's secret, and gives nothing", async () => {
    for (const headers of [{}, { Authorization: "Bearer not-the-secret" }, await passCookie()]) {
      const answer = await askForPass(headers);
      expect([answer.status, answer.headers.get("Set-Cookie")]).toEqual([404, null]);
    }
  });

  it("is a cookie that scripts cannot read, and does not hold the secret", async () => {
    const cookie = (await askForPass()).headers.get("Set-Cookie") ?? "";
    expect(cookie).toMatch(
      /^maintenance_pass=\d+\.[0-9a-f]{64}; Path=\/api; Max-Age=43200; HttpOnly; Secure; SameSite=Strict$/u,
    );
    expect(cookie).not.toContain(env.SITE_SECRET);
  });

  it("opens the whole site during maintenance, as the secret does", async () => {
    const token = await makeGuestToken("Checks");
    const pass = await passCookie();
    const open = await openKeptTab(LISTS, token, pass);
    await switchTo(true);

    for (const headers of [pass, SECRET]) {
      expect(await post(openSite(token), headers)).toMatchObject({ reply: { type: "site_view" } });
      expect(await readStatus(headers)).toEqual({ isUnderMaintenance: false });
    }
    const heardBefore = open.received.length;
    await openKeptTab(LISTS, await makeGuestTokenDuring("Joins", pass), pass);
    await expect.poll(() => open.received.length).toBeGreaterThan(heardBefore);
  });

  it("opens nothing when it is forged, changed or run out", async () => {
    const token = await makeGuestToken("Forges");
    const now = Date.now();
    const clock = vi.spyOn(Date, "now").mockReturnValue(now - PASS_LASTS_MS);
    const old = await passCookie();
    clock.mockRestore();
    const { Cookie: valid = "" } = await passCookie();
    await switchTo(true);

    for (const Cookie of [
      old["Cookie"] ?? "",
      valid.replace(/pass=\d/u, "pass=9"),
      valid.replace(/.$/u, (last) => (last === "0" ? "1" : "0")),
      `maintenance_pass=${String(now + PASS_LASTS_MS)}.${"0".repeat(64)}`,
      "maintenance_pass=",
      `maintenance_pass=${env.SITE_SECRET}`,
    ]) {
      expect(await post(openSite(token), { Cookie })).toEqual(CLOSED);
    }
    expect(await post(openSite(token), { Cookie: valid })).toMatchObject({ status: 200 });
  });
});

async function makeGuestTokenDuring(username: string, headers: Headers): Promise<string> {
  const intent = { type: "make_guest", protocolVersion: PROTOCOL_VERSION, username };
  const { reply } = await post({ ...intent, humanCheck: crypto.randomUUID() }, headers);
  expect(reply).toMatchObject({ type: "guest_made" });
  return String(Reflect.get(Object(reply), "token"));
}
