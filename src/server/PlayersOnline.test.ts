import { env, exports } from "cloudflare:workers";
import { createScheduledController } from "cloudflare:test";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { OnlinePlayerView } from "../shared/OnlinePlayerView";
import { parseSiteListMessage } from "../shared/parseSiteListMessage";
import { freeClosedRoom } from "./freeClosedRoom";
import { LOGIN_LASTS_MS } from "./LOGIN_LASTS_MS";
import { sha256Hex } from "./sha256Hex";
import { givePassword } from "./testing/givePassword";
import { accountIdOf } from "./testing/accountIdOf";
import { iconOf } from "./testing/iconOf";
import { linkTokensTo } from "./testing/linkTokensTo";
import { makeGuestToken } from "./testing/makeGuestToken";
import { registeredToken } from "./testing/registeredToken";
import { sendAs } from "./testing/sendAs";
import { setLastUse } from "./testing/setLastUse";
import { startedMatch } from "./testing/startedMatch";
import { waitingRoom } from "./testing/waitingRoom";
import worker from "./worker";

type SiteTab = {
  readonly socket: WebSocket;
  readonly messages: () => ReadonlyArray<string>;
  readonly closeCodes: () => ReadonlyArray<number>;
  readonly players: () => ReadonlyArray<OnlinePlayerView>;
};

const opened: SiteTab[] = [];

function playersIn(message: string | undefined): ReadonlyArray<OnlinePlayerView> {
  const parsed = parseSiteListMessage(message ?? "");
  if (!parsed.ok || parsed.value.type !== "players_online") {
    throw new Error("the list of players online is unreadable");
  }
  return parsed.value.players;
}

function isPlayersOnline(message: string): boolean {
  const parsed = parseSiteListMessage(message);
  return parsed.ok && parsed.value.type === "players_online";
}

async function openTab(token: string | null): Promise<SiteTab> {
  const protocols = token === null ? "dawn-of-man" : `dawn-of-man, ${token}`;
  const { status, headers, webSocket } = await exports.default.fetch(
    "https://dawn-of-man.test/api/players-online/connect",
    { headers: { Upgrade: "websocket", "Sec-WebSocket-Protocol": protocols } },
  );
  expect(status).toBe(101);
  expect(headers.get("Sec-WebSocket-Protocol")).toBe("dawn-of-man");
  if (webSocket === null) {
    throw new Error("the site did not open a connection");
  }
  let messages: ReadonlyArray<string> = [];
  let closeCodes: ReadonlyArray<number> = [];
  webSocket.addEventListener("message", (event) => {
    const message = String(event.data);
    messages = isPlayersOnline(message) ? [...messages, message] : messages;
  });
  webSocket.addEventListener("close", (event) => {
    closeCodes = [...closeCodes, event.code];
  });
  webSocket.accept({ allowHalfOpen: true });
  await vi.waitFor(() => {
    expect(messages.length).toBeGreaterThan(0);
  });
  const tab: SiteTab = {
    socket: webSocket,
    messages: () => messages,
    closeCodes: () => closeCodes,
    players: () => playersIn(messages.at(-1)),
  };
  opened.push(tab);
  return tab;
}

function statusesOn(tab: SiteTab): Readonly<Record<string, string>> {
  return Object.fromEntries(tab.players().map(({ username, status }) => [username, status]));
}

async function expectStatuses(
  tab: SiteTab,
  statuses: Readonly<Record<string, string>>,
): Promise<void> {
  await vi.waitFor(() => {
    expect(statusesOn(tab)).toEqual(statuses);
  });
}

async function closeTab(tab: SiteTab): Promise<void> {
  tab.socket.close();
  await vi.waitFor(() => {
    expect(tab.closeCodes()).toHaveLength(1);
  });
}

afterEach(async () => {
  await Promise.all(opened.splice(0).map(closeTab));
});

describe("the list of players online", () => {
  it("holds each logged-in player once, by name, with icon and status and nothing else", async () => {
    const [zoe, ann] = await Promise.all([makeGuestToken("zoe"), makeGuestToken("Ann")]);
    await openTab(zoe);
    await openTab(ann);
    await openTab(ann);

    const visitor = await openTab(null);

    expect(visitor.players()).toEqual([
      {
        account: await accountIdOf("Ann"),
        username: "Ann",
        icon: await iconOf("Ann"),
        status: "online",
      },
      {
        account: await accountIdOf("zoe"),
        username: "zoe",
        icon: await iconOf("zoe"),
        status: "online",
      },
    ]);
  });

  it("changes in every open tab when a player comes, and only when the last tab closes", async () => {
    const token = await makeGuestToken("Twice");
    const visitor = await openTab(null);
    const first = await openTab(token);
    await expectStatuses(visitor, { Twice: "online" });
    const second = await openTab(token);
    const received = visitor.messages().length;

    await closeTab(first);
    expect(statusesOn(await openTab(null))).toEqual({ Twice: "online" });
    expect(visitor.messages()).toHaveLength(received);
    await closeTab(second);

    await vi.waitFor(() => {
      expect(statusesOn(visitor)).toEqual({});
    });
  });

  it.each([
    ["forged", async () => Promise.resolve("f".repeat(64))],
    ["malformed", async () => Promise.resolve("not-a-token")],
    [
      "expired",
      async () => {
        const token = await makeGuestToken("Expired");
        await env.DB.prepare("UPDATE logins SET last_used_at = ?1 WHERE token_hash = ?2")
          .bind(Date.now() - LOGIN_LASTS_MS, await sha256Hex(token))
          .run();
        return token;
      },
    ],
  ])("shows the list to a browser with a %s token without adding it", async (kind, tokenOf) => {
    await openTab(await makeGuestToken(`Seen ${kind}`));

    const tab = await openTab(await tokenOf());

    expect(statusesOn(tab)).toEqual({ [`Seen ${kind}`]: "online" });
  });

  it("asks for a WebSocket when the request is not one", async () => {
    const response = await exports.default.fetch(
      "https://dawn-of-man.test/api/players-online/connect",
    );

    expect(response.status).toBe(426);
  });

  it("closes a connection that sends a message and takes its player off", async () => {
    const visitor = await openTab(null);
    const talker = await openTab(await makeGuestToken("Talker"));
    await expectStatuses(visitor, { Talker: "online" });

    talker.socket.send("hello");

    await vi.waitFor(() => {
      expect(talker.closeCodes()).toEqual([1008]);
    });
    await vi.waitFor(() => {
      expect(statusesOn(visitor)).toEqual({});
    });
  });
});

describe("a change of a player online", () => {
  it("shows a new username and icon in every open tab", async () => {
    const token = await makeGuestToken("Before");
    const tab = await openTab(token);
    const account = await accountIdOf("Before");
    const icon = { picture: "owl", color: "#ffffff", background: "#102030" };

    await sendAs(token, "change_username", { username: "After" });
    await sendAs(token, "change_icon", { icon });

    await vi.waitFor(() => {
      expect(tab.players()).toEqual([{ account, username: "After", icon, status: "online" }]);
    });
  });

  it("shows the username a guest signs up with", async () => {
    const token = await makeGuestToken("Guesting");
    const tab = await openTab(token);

    await sendAs(token, "sign_up", {
      username: "Registered",
      email: "online-signup@example.com",
      password: "hunter-gatherer",
    });

    await vi.waitFor(() => {
      expect(statusesOn(tab)).toEqual({ Registered: "online" });
    });
  });

  it("shows a match from its start until its room closes", async () => {
    const [first = "", second = ""] = await waitingRoom(2, ["Starter1", "Starter2"]);
    const tab = await openTab(first);
    await openTab(second);
    await expectStatuses(tab, { Starter1: "online", Starter2: "online" });

    await sendAs(first, "answer_start", { answer: "yes" });
    await sendAs(second, "answer_start", { answer: "yes" });

    await expectStatuses(tab, { Starter1: "in_a_match", Starter2: "in_a_match" });
    const room = await env.DB.prepare(
      "SELECT room_id FROM accounts WHERE username = 'Starter1'",
    ).first<string>("room_id");
    await freeClosedRoom(env, room ?? "");
    await vi.waitFor(() => {
      expect(statusesOn(tab)).toEqual({ Starter1: "online", Starter2: "online" });
    });
  });

  it("shows a player who opens the site during their match as in a match", async () => {
    const [, token] = await startedMatch("Playing1", "Playing2");

    expect(statusesOn(await openTab(token))).toEqual({ Playing1: "in_a_match" });
  });
});

describe("the end of a login", () => {
  it("takes a player who logs out off the list, whose tab goes on showing it", async () => {
    const [leaver, stayer] = await Promise.all([
      makeGuestToken("Leaving"),
      makeGuestToken("Stays"),
    ]);
    const tab = await openTab(leaver);
    await openTab(stayer);

    await sendAs(leaver, "log_out");

    await expectStatuses(tab, { Stays: "online" });
    expect(tab.closeCodes()).toEqual([]);
  });

  it("keeps a registered player who is still logged in in another browser", async () => {
    const token = await registeredToken("Both", { email: "online-both@example.com" });
    const otherToken = "c".repeat(64);
    await env.DB.prepare(
      `INSERT INTO logins (token_hash, account_id, last_used_at)
SELECT ?1, account_id, last_used_at FROM logins WHERE token_hash = ?2`,
    )
      .bind(await sha256Hex(otherToken), await sha256Hex(token))
      .run();
    const tab = await openTab(token);
    const otherTab = await openTab(otherToken);

    await sendAs(token, "log_out");
    expect(statusesOn(await openTab(null))).toEqual({ Both: "online" });

    await closeTab(otherTab);
    await vi.waitFor(() => {
      expect(statusesOn(tab)).toEqual({});
    });
  });

  it("takes a deleted account off the list", async () => {
    const token = await registeredToken("Deleting", { email: "online-deleting@example.com" });
    const password = await givePassword("Deleting");
    const tab = await openTab(token);

    await sendAs(token, "delete_account", { password });

    await vi.waitFor(() => {
      expect(statusesOn(tab)).toEqual({});
    });
  });

  it("takes a player off whose password was reset, until they open the site again", async () => {
    const email = "online-reset@example.com";
    const token = await registeredToken("Resetting", { email, isConfirmed: true });
    const tab = await openTab(token);
    await sendAs(token, "request_reset", { email });
    const [linkToken] = await linkTokensTo(email, "reset");

    await sendAs(token, "reset_password", { linkToken, password: "new-password" });

    await vi.waitFor(() => {
      expect(statusesOn(tab)).toEqual({});
    });
  });

  it("takes a guest off whom the daily cleanup deletes", async () => {
    const tab = await openTab(await makeGuestToken("Forgotten"));
    await setLastUse("Forgotten", Date.now() - LOGIN_LASTS_MS);

    await worker.scheduled(createScheduledController(), env);

    await vi.waitFor(() => {
      expect(statusesOn(tab)).toEqual({});
    });
  });
});
