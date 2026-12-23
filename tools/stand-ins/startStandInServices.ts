import { createServer, type IncomingMessage } from "node:http";
import { text } from "node:stream/consumers";
import * as v from "valibot";
import { EMAIL_TEST_SETTINGS } from "./EMAIL_TEST_SETTINGS.ts";
import { STAND_IN_TURNSTILE_SCRIPT } from "./STAND_IN_TURNSTILE_SCRIPT.ts";
import { StandInMailbox } from "./StandInMailbox.ts";
import type { StandInServices } from "./StandInServices.ts";
import { TURNSTILE_TEST_KEYS } from "./TURNSTILE_TEST_KEYS.ts";

type Memory = { readonly usedTokens: Set<string>; readonly mailbox: StandInMailbox };

type Answer = { readonly status: number; readonly type: string; readonly body: string };

const HOST = "127.0.0.1";
const ANY_FREE_PORT = 0;
const REFUSED_TOKEN = "refused";
const CHECK_SCHEMA = v.object({ secret: v.string(), response: v.string() });

function jsonAnswer(body: unknown): Answer {
  return { status: 200, type: "application/json", body: JSON.stringify(body) };
}

function checkToken(body: string, usedTokens: Set<string>): Answer {
  const { secret, response } = v.parse(CHECK_SCHEMA, JSON.parse(body));
  const isPassed =
    secret === TURNSTILE_TEST_KEYS.secret &&
    response !== REFUSED_TOKEN &&
    !usedTokens.has(response);
  usedTokens.add(response);
  return jsonAnswer({ success: isPassed });
}

async function answerTo(
  request: IncomingMessage,
  { usedTokens, mailbox }: Memory,
): Promise<Answer> {
  const { pathname } = new URL(request.url ?? "/", `http://${HOST}`);
  switch (pathname) {
    case "/":
      return { status: 200, type: "text/plain", body: "ready" };
    case "/turnstile/v0/api.js":
      return { status: 200, type: "text/javascript", body: STAND_IN_TURNSTILE_SCRIPT };
    case "/turnstile/v0/siteverify":
      return checkToken(await text(request), usedTokens);
    case "/v3/smtp/email": {
      const body = await text(request);
      const status = mailbox.statusAfterReceiving(request.headers["api-key"], body);
      return { ...jsonAnswer({}), status };
    }
    case "/emails":
      return jsonAnswer(mailbox.emails());
    default:
      return { status: 404, type: "text/plain", body: "not found" };
  }
}

export async function startStandInServices(port = ANY_FREE_PORT): Promise<StandInServices> {
  const memory: Memory = { usedTokens: new Set<string>(), mailbox: new StandInMailbox() };
  const server = createServer((request, response) => {
    answerTo(request, memory).then(
      ({ status, type, body }) => response.writeHead(status, { "Content-Type": type }).end(body),
      () => response.writeHead(500).end(),
    );
  });
  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);
    server.listen(port, HOST, resolve);
  });
  const address = server.address();
  if (address === null || typeof address === "string") {
    throw new Error("the stand-in services have no port");
  }
  const ownAddress = `http://${HOST}:${String(address.port)}`;
  return {
    settings: {
      TURNSTILE_ADDRESS: ownAddress,
      TURNSTILE_SITE_KEY: TURNSTILE_TEST_KEYS.site,
      TURNSTILE_SECRET_KEY: TURNSTILE_TEST_KEYS.secret,
      EMAIL_SERVICE_ADDRESS: ownAddress,
      EMAIL_API_KEY: EMAIL_TEST_SETTINGS.key,
      EMAIL_SENDER_ADDRESS: EMAIL_TEST_SETTINGS.sender,
    },
    takeEmails: () => memory.mailbox.takeEmails(),
    close: async () => {
      server.closeAllConnections();
      await new Promise((resolve) => server.close(resolve));
    },
  };
}
