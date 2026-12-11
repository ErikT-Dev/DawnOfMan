import { exports } from "cloudflare:workers";
import { describe, expect, it } from "vitest";
import { makeGuestToken } from "./testing/makeGuestToken";
import { roomOfReply } from "./testing/roomOfReply";
import { sendAs } from "./testing/sendAs";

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

async function startedMatch(first: string, second: string): Promise<readonly [string, string]> {
  const [firstToken, secondToken] = await Promise.all([
    makeGuestToken(first),
    makeGuestToken(second),
  ]);
  const created = await sendAs(firstToken, "create_room", { isPublic: false, size: 2 });
  const { code } = roomOfReply(created.reply);
  await sendAs(secondToken, "join_room", { code });
  await sendAs(firstToken, "answer_start", { answer: "yes" });
  await sendAs(secondToken, "answer_start", { answer: "yes" });
  return [code, firstToken];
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

  it("refuses a connection without a token or with a forged one", async () => {
    const [code] = await startedMatch("Forged1", "Forged2");

    const withoutToken = await openConnection(code, null);
    const withForgedToken = await openConnection(code, `dawn-of-man, ${"0".repeat(64)}`);

    expect(withoutToken.status).toBe(401);
    expect(withForgedToken.status).toBe(401);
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
