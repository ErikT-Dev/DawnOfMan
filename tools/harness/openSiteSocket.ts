import type { TestHarness } from "wrangler";
import { SITE_ORIGIN } from "./SITE_ORIGIN.ts";
import type { SiteAccount } from "./SiteAccount.ts";
import type { SiteSocket } from "./SiteSocket.ts";

const WAIT_LIMIT_MS = 5000;
const NORMAL_CLOSURE = 1000;

export async function openSiteSocket(
  server: TestHarness,
  path: string,
  { token, cookie }: Pick<SiteAccount, "token" | "cookie">,
): Promise<SiteSocket> {
  const protocols = token === null ? "dawn-of-man" : `dawn-of-man, ${token}`;
  const response = await server.fetch(`${SITE_ORIGIN}${path}`, {
    headers: { Upgrade: "websocket", "Sec-WebSocket-Protocol": protocols, ...(cookie === null ? {} : { Cookie: cookie }) },
  });
  const socket = response.webSocket;
  if (response.status !== 101 || socket === null) {
    throw new Error(`the site refused a connection to ${path} with ${String(response.status)}`);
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

  const closed = new Promise<void>((resolve) => {
    socket.addEventListener("close", () => {
      resolve();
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
    messages: () => messages,
    send: (raw) => {
      socket.send(raw);
    },
    waitFor,
    closed,
    close: () => {
      socket.close(NORMAL_CLOSURE, "closed by the site driver");
    },
  };
}
