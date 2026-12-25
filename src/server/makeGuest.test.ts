import { env } from "cloudflare:workers";
import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { accountIdOf } from "./testing/accountIdOf";
import { databaseRows } from "./testing/databaseRows";
import { iconOf } from "./testing/iconOf";
import { makeGuestToken } from "./testing/makeGuestToken";
import { rejectedReply } from "./testing/rejectedReply";
import { sendAs } from "./testing/sendAs";
import { sendSiteIntent } from "./testing/sendSiteIntent";

const GUEST_MADE_SCHEMA = v.object({
  type: v.literal("guest_made"),
  token: v.string(),
  view: v.unknown(),
});

async function makeGuest(
  username: unknown,
  humanCheck: unknown = crypto.randomUUID(),
): ReturnType<typeof sendSiteIntent> {
  return sendSiteIntent({
    type: "make_guest",
    protocolVersion: PROTOCOL_VERSION,
    username,
    humanCheck,
  });
}

describe("making a guest", () => {
  it("makes a guest with the chosen username and a session token of 256 bits", async () => {
    const { status, reply } = await makeGuest("Ann");

    expect(status).toBe(200);
    const guest = v.parse(GUEST_MADE_SCHEMA, reply);
    expect(guest.token).toMatch(/^[0-9a-f]{64}$/u);
    expect(guest.view).toEqual({
      account: await accountIdOf("Ann"),
      username: "Ann",
      icon: await iconOf("Ann"),
      isRegistered: false,
      email: null,
      room: null,
      savedGames: [],
    });
  });

  it("shows the lobby to a guest who opens the site again with their token", async () => {
    const token = await makeGuestToken("Ada");

    const { reply } = await sendAs(token, "open_site");

    expect(reply).toEqual({
      type: "site_view",
      protocolVersion: PROTOCOL_VERSION,
      view: {
        account: await accountIdOf("Ada"),
        username: "Ada",
        icon: await iconOf("Ada"),
        isRegistered: false,
        email: null,
        room: null,
        savedGames: [],
      },
    });
  });

  it("keeps only a hash of the session token", async () => {
    const token = await makeGuestToken("Hashed");

    const row = await env.DB.prepare("SELECT * FROM accounts WHERE username = 'Hashed'").first();

    expect(JSON.stringify(row)).not.toContain(token);
  });

  it.each([
    ["too short", "ab"],
    ["too long", "A".repeat(21)],
    ["starting with a space", " Ann"],
    ["ending with a space", "Ann "],
    ["with two spaces in a row", "Ann  Lee"],
    ["with a sign", "Ann!"],
    ["with a letter outside A to Z", "Ann\u00e9"],
    ["reserved", "Deleted Player"],
  ])("refuses a username %s and makes no account", async (situation, username) => {
    const before = await databaseRows();

    const { status, reply } = await makeGuest(username);

    expect(status).toBe(400);
    expect(reply).toEqual(rejectedReply("username_invalid"));
    expect(await databaseRows()).toEqual(before);
  });

  it("accepts letters, digits, single spaces, hyphens and underscores", async () => {
    const { reply } = await makeGuest("Swift River_Hunter-2");

    expect(reply).toMatchObject({ type: "guest_made" });
  });

  it("refuses a username another account has with other capital letters", async () => {
    await makeGuestToken("Bob");
    const before = await databaseRows();

    const { reply } = await makeGuest("bOB");

    expect(reply).toEqual(rejectedReply("username_taken"));
    expect(await databaseRows()).toEqual(before);
  });

  it.each([
    ["text that is not JSON", "{not json", "malformed_message"],
    [
      "a request without a username",
      { type: "make_guest", protocolVersion: PROTOCOL_VERSION },
      "malformed_message",
    ],
    [
      "an older protocol version",
      { type: "make_guest", protocolVersion: 0, username: "Old" },
      "wrong_protocol_version",
    ],
    [
      "an unknown request",
      { type: "become_admin", protocolVersion: PROTOCOL_VERSION },
      "unknown_action",
    ],
  ])("answers %s with its reason and changes nothing", async (situation, intent, reason) => {
    const before = await databaseRows();

    const { status, reply } = await sendSiteIntent(intent);

    expect(status).toBe(400);
    expect(reply).toEqual(rejectedReply(reason));
    expect(await databaseRows()).toEqual(before);
  });
});

describe("requests that need an account", () => {
  it("refuses a request without a token as not logged in", async () => {
    const { reply } = await sendSiteIntent({
      type: "join_room",
      protocolVersion: PROTOCOL_VERSION,
      code: "ABCDEF",
    });

    expect(reply).toEqual(rejectedReply("not_logged_in"));
  });

  it("refuses a forged token and changes nothing", async () => {
    const before = await databaseRows();

    const { reply } = await sendAs("f".repeat(64), "create_room", { isPublic: false, size: 2 });

    expect(reply).toEqual(rejectedReply("invalid_token"));
    expect(await databaseRows()).toEqual(before);
  });

  it("refuses the token of an account that no longer exists", async () => {
    const token = await makeGuestToken("Gone");
    await env.DB.prepare("DELETE FROM accounts WHERE username = 'Gone'").run();
    const before = await databaseRows();

    const { reply } = await sendAs(token, "create_room", { isPublic: false, size: 2 });

    expect(reply).toEqual(rejectedReply("invalid_token"));
    expect(await databaseRows()).toEqual(before);
  });
});
