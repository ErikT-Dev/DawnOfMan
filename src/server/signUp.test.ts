import { env } from "cloudflare:workers";
import { describe, expect, it } from "vitest";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { accountIdOf } from "./testing/accountIdOf";
import { databaseRows } from "./testing/databaseRows";
import { iconOf } from "./testing/iconOf";
import { makeGuestToken } from "./testing/makeGuestToken";
import { rejectedReply } from "./testing/rejectedReply";
import { sendAs } from "./testing/sendAs";
import { sendSiteIntent } from "./testing/sendSiteIntent";
import { setLastUse } from "./testing/setLastUse";
import { signUpAs } from "./testing/signUpAs";
import { startedMatch } from "./testing/startedMatch";
import { tokenOfReply } from "./testing/tokenOfReply";
import { watchConsole } from "./testing/watchConsole";

const FIELDS = { email: "ann@example.com", password: "hunter-gatherer" };

async function accountRow(username: string): Promise<Readonly<Record<string, unknown>> | null> {
  return env.DB.prepare("SELECT * FROM accounts WHERE username = ?").bind(username).first();
}

describe("signing up as a guest", () => {
  it("registers the account and keeps its login, its id and its seat", async () => {
    const [code, token] = await startedMatch("Climber1", "Climber2");
    const before = await accountRow("Climber1");

    const { status, reply } = await sendAs(token, "sign_up", FIELDS);

    expect(status).toBe(200);
    expect(reply).toMatchObject({
      type: "site_view",
      view: { username: "Climber1", isRegistered: true, room: { code, state: "running" } },
    });
    const after = await accountRow("Climber1");
    expect(after).toMatchObject({
      id: before?.["id"],
      room_id: before?.["room_id"],
      registered: 1,
      email: "ann@example.com",
      email_confirmed: 0,
    });
    expect((await sendAs(token, "open_site")).reply).toMatchObject({ type: "site_view" });
  });

  it("changes the username when another one is given", async () => {
    const token = await makeGuestToken("OldName");

    const { reply } = await sendAs(token, "sign_up", { ...FIELDS, username: "NewName" });

    expect(reply).toMatchObject({ view: { username: "NewName", isRegistered: true } });
    expect(await accountRow("OldName")).toBeNull();
  });

  it("changes only the account whose token is sent", async () => {
    const [ownToken] = await Promise.all([makeGuestToken("Signer"), makeGuestToken("Bystander")]);
    const before = await accountRow("Bystander");

    await sendAs(ownToken, "sign_up", FIELDS);

    expect(await accountRow("Bystander")).toEqual(before);
  });

  it("signs up once when the request arrives twice at the same time", async () => {
    const token = await makeGuestToken("Twice");

    const answers = await Promise.all([
      sendAs(token, "sign_up", { ...FIELDS, email: "twice@example.com" }),
      sendAs(token, "sign_up", { ...FIELDS, email: "twice@example.com" }),
    ]);

    const replies = answers.map(({ reply }) => reply);
    expect(replies).toContainEqual(rejectedReply("already_registered"));
    expect(replies).toContainEqual(expect.objectContaining({ type: "site_view" }));
  });

  it("refuses a username another account has and changes nothing", async () => {
    const token = await makeGuestToken("Wisher");
    await makeGuestToken("Holder");
    const before = await databaseRows();

    const { reply } = await sendAs(token, "sign_up", {
      password: FIELDS.password,
      email: "wisher@example.com",
      username: "HOLDER",
    });

    expect(reply).toEqual(rejectedReply("username_taken"));
    expect(await databaseRows()).toEqual(before);
  });
});

describe("signing up directly", () => {
  it("makes a registered account that is logged in", async () => {
    const { status, reply } = await signUpAs("Direct");

    expect(status).toBe(200);
    expect(reply).toEqual({
      type: "logged_in",
      protocolVersion: PROTOCOL_VERSION,
      token: tokenOfReply(reply),
      view: {
        account: await accountIdOf("Direct"),
        username: "Direct",
        icon: await iconOf("Direct"),
        isRegistered: true,
        email: { address: "Direct@example.com", isConfirmed: false, pending: null },
        room: null,
        savedGames: [],
      },
    });
    expect((await sendAs(tokenOfReply(reply), "open_site")).reply).toMatchObject({
      view: { username: "Direct" },
    });
  });

  it("keeps neither the password nor the token, and logs nothing", async () => {
    const linesLogged = watchConsole();

    const { reply } = await signUpAs("Secretive", { password: "very-secret-words" });

    const stored = JSON.stringify(await databaseRows());

    expect(stored).not.toContain("very-secret-words");
    expect(stored).not.toContain(tokenOfReply(reply));
    expect(linesLogged()).toEqual([]);
  });

  it("answers the same for an address that is confirmed on another account", async () => {
    await signUpAs("Owner", { email: "shared@example.com" });
    await env.DB.prepare("UPDATE accounts SET email_confirmed = 1 WHERE username = 'Owner'").run();

    const { reply } = await signUpAs("Later", { email: "Shared+x@example.com" });

    expect(reply).toMatchObject({ type: "logged_in", view: { username: "Later" } });
    expect(await accountRow("Later")).toMatchObject({
      email: "Shared+x@example.com",
      email_confirmed: 0,
    });
  });
});

describe("a signup that is refused", () => {
  it.each([
    ["no username", { username: undefined }, "username_invalid"],
    ["a reserved username", { username: "Deleted player" }, "username_invalid"],
    ["an address without a dot", { email: "ann@example" }, "email_invalid"],
    ["a password that is too short", { password: "1234567" }, "password_invalid"],
    ["no human check", { humanCheck: undefined }, "human_check_failed"],
    ["a refused human check", { humanCheck: "refused" }, "human_check_failed"],
    ["a forged token", { token: "f".repeat(64) }, "invalid_token"],
    ["a token that is not text", { token: 42 }, "malformed_message"],
    ["no password", { password: undefined }, "malformed_message"],
    ["an address that is not text", { email: ["ann@example.com"] }, "malformed_message"],
  ])("answers %s with its reason and changes nothing", async (situation, fields, reason) => {
    const before = await databaseRows();

    const { status, reply } = await signUpAs("Refused", fields);

    expect(status).toBe(400);
    expect(reply).toEqual(rejectedReply(reason));
    expect(await databaseRows()).toEqual(before);
  });

  it("does not use up the human check when a field is not valid", async () => {
    const humanCheck = crypto.randomUUID();
    await signUpAs("Mistyped", { humanCheck, email: "ann" });

    const { reply } = await signUpAs("Mistyped", { humanCheck });

    expect(reply).toMatchObject({ type: "logged_in" });
  });

  it("refuses a login that ran out", async () => {
    const token = await makeGuestToken("Expired");
    await setLastUse("Expired", 0);
    const before = await databaseRows();

    const { reply } = await sendAs(token, "sign_up", FIELDS);

    expect(reply).toEqual(rejectedReply("not_logged_in"));
    expect(await databaseRows()).toEqual(before);
  });

  it("refuses a registered user and keeps their address and password", async () => {
    const token = tokenOfReply((await signUpAs("Already")).reply);
    const before = await databaseRows();

    const { reply } = await sendAs(token, "sign_up", {
      email: "thief@example.com",
      password: "another-password",
    });

    expect(reply).toEqual(rejectedReply("already_registered"));
    expect(await databaseRows()).toEqual(before);
  });

  it("answers text that is not JSON as malformed", async () => {
    const { reply } = await sendSiteIntent('{"type":"sign_up"');

    expect(reply).toEqual(rejectedReply("malformed_message"));
  });
});
