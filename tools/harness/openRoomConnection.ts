import type { TestHarness } from "wrangler";
import type { RoomConnection } from "./RoomConnection.ts";
import { SITE_ORIGIN } from "./SITE_ORIGIN.ts";

const WAIT_LIMIT_MS = 5000;
const NORMAL_CLOSURE = 1000;

export async function openRoomConnection(
  server: TestHarness,
  code: string,
  token: string,
): Promise<RoomConnection> {
  const response = await server.fetch(`${SITE_ORIGIN}/api/rooms/${code}/connect`, {
    headers: { Upgrade: "websocket", "Sec-WebSocket-Protocol": `dawn-of-man, ${token}` },
  });
  const socket = response.webSocket;
  if (response.status !== 101 || socket === null) {
    throw new Error(`the room ${code} refused a connection with ${String(response.status)}`);
  }
  socket.accept();
  const messages: Array<string> = [];
  const checks = new Set<() => void>();
  socket.addEventListener("message", (event) => {
    messages.push(typeof event.data === "string" ? event.data : "");
    checks.forEach((check) => {
      check();
    });
  });

  function waitFor(
    isDone: (received: ReadonlyArray<string>) => boolean,
    what: string,
  ): Promise<void> {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        checks.delete(check);
        reject(new Error(`timed out waiting for ${what}`));
      }, WAIT_LIMIT_MS);
      function check(): void {
        if (isDone(messages)) {
          clearTimeout(timer);
          checks.delete(check);
          resolve();
        }
      }
      checks.add(check);
      check();
    });
  }

  return {
    code,
    messages: () => messages,
    send: (raw) => {
      socket.send(raw);
    },
    waitFor,
    close: () => {
      socket.close(NORMAL_CLOSURE, "closed by the site driver");
    },
  };
}
