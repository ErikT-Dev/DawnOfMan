import { createExecutionContext } from "cloudflare:test";
import { env } from "cloudflare:workers";
import { describe, expect, it } from "vitest";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { handleSiteIntent } from "./handleSiteIntent";
import { confirmWith } from "./testing/confirmWith";
import { databaseRows } from "./testing/databaseRows";
import { emailsTo } from "./testing/emailsTo";
import { linkTokensTo } from "./testing/linkTokensTo";
import { makeGuestToken } from "./testing/makeGuestToken";
import { registeredToken } from "./testing/registeredToken";
import { rejectedReply } from "./testing/rejectedReply";
import { sendAs } from "./testing/sendAs";
import { sendSiteIntent } from "./testing/sendSiteIntent";
import { signUpAs } from "./testing/signUpAs";
import { watchConsole } from "./testing/watchConsole";

const CONFIRMED = { type: "email_confirmed", protocolVersion: PROTOCOL_VERSION };

async function addressOf(username: string): Promise<Readonly<Record<string, unknown>> | null> {
  return env.DB.prepare("SELECT email, email_confirmed FROM accounts WHERE username = ?")
    .bind(username)
    .first();
}

async function linkSentTo(username: string, email: string): Promise<string> {
  await sendAs(await registeredToken(username, { email }), "resend_confirmation");
  return (await linkTokensTo(email, "confirm")).at(-1) ?? "";
}

describe("the emails of a signup", () => {
  it("sends a link that confirms the address, and stores neither link nor count in plain form", async () => {
    await signUpAs("Signer", { email: "signer@example.com" });

    const emails = await emailsTo("signer@example.com");
    const [token = ""] = await linkTokensTo("signer@example.com", "confirm");

    expect(emails).toHaveLength(1);
    expect(emails[0]).toMatchObject({
      from: "dawn-of-man@example.com",
      subject: "Confirm your email address for Dawn of Man",
    });
    expect(emails[0]?.html).toContain(`href="https://dawn-of-man.test/#confirm=${token}"`);
    expect(JSON.stringify(await databaseRows())).not.toContain(token);
    expect((await confirmWith(token)).reply).toEqual(CONFIRMED);
    expect(await addressOf("Signer")).toEqual({ email: "signer@example.com", email_confirmed: 1 });
  });

  it("says an address is in use, without a link that confirms it", async () => {
    await registeredToken("Holder", { email: "holder@example.com", isConfirmed: true });

    const { reply } = await signUpAs("Second", { email: "Holder+2@example.com" });

    const emails = await emailsTo("Holder+2@example.com");
    expect(reply).toMatchObject({ type: "logged_in" });
    expect(emails.map(({ subject }) => subject)).toEqual([
      "Your email address is already in use on Dawn of Man",
    ]);
    expect(await linkTokensTo("Holder+2@example.com", "confirm")).toEqual([]);
  });

  it("succeeds when the email cannot be sent, which does not count", async () => {
    const { reply } = await signUpAs("Unlucky", { email: "undeliverable@example.com" });

    const sent = await env.DB.prepare(
      `SELECT 1 FROM sent_emails JOIN accounts ON accounts.id = account_id
WHERE username = 'Unlucky'`,
    ).first();
    expect(reply).toMatchObject({ type: "logged_in" });
    expect(sent).toBeNull();
  });

  it("is refused and changes nothing once the address has had 3 emails", async () => {
    const token = await registeredToken("Asker", { email: "busy@example.com" });
    for (let email = 1; email <= 3; email += 1) {
      await sendAs(token, "resend_confirmation");
    }
    const before = await databaseRows();

    const { reply } = await signUpAs("Late", { email: "BUSY+late@example.com" });

    expect(reply).toEqual(rejectedReply("email_limit_reached"));
    expect(await databaseRows()).toEqual(before);
  });
});

describe("asking for the confirmation link again", () => {
  it("needs no human check and makes the older link useless", async () => {
    const token = await registeredToken("Repeater", { email: "repeater@example.com" });
    await sendAs(token, "resend_confirmation");
    const [older] = await linkTokensTo("repeater@example.com", "confirm");

    const { reply } = await sendAs(token, "resend_confirmation", { humanCheck: undefined });
    const newer = (await linkTokensTo("repeater@example.com", "confirm")).at(-1);

    expect(reply).toMatchObject({ type: "site_view", view: { username: "Repeater" } });
    expect((await confirmWith(older)).reply).toEqual(rejectedReply("link_expired"));
    expect((await confirmWith(newer)).reply).toEqual(CONFIRMED);
  });

  it("sends nothing when the address is confirmed already", async () => {
    const email = "settled@example.com";
    const token = await registeredToken("Settled", { email, isConfirmed: true });

    const { reply } = await sendAs(token, "resend_confirmation");

    expect(reply).toMatchObject({ type: "site_view" });
    expect(await emailsTo(email)).toEqual([]);
  });

  it("says when the email cannot be sent, and changes nothing", async () => {
    const token = await registeredToken("Stuck", { email: "undeliverable+2@example.com" });
    const before = await databaseRows();

    const { reply } = await sendAs(token, "resend_confirmation");

    expect(reply).toEqual(rejectedReply("email_not_sent"));
    expect(await databaseRows()).toEqual(before);
  });

  it.each([
    ["the service cannot be reached", { EMAIL_SERVICE_ADDRESS: "http://127.0.0.1:1" }],
    ["the service refuses the key", { EMAIL_API_KEY: "another-key" }],
    ["the site has no key", { EMAIL_API_KEY: "" }],
    ["the site has no sending address", { EMAIL_SENDER_ADDRESS: "" }],
  ])("fails without a log line when %s", async (situation, settings) => {
    const username = `Cut${String(situation.length)}`;
    const token = await registeredToken(username, { email: `${username}@example.com` });
    const intent = { type: "resend_confirmation", protocolVersion: PROTOCOL_VERSION, token };
    const linesLogged = watchConsole();
    const before = await databaseRows();

    const reply = await handleSiteIntent({ ...env, ...settings }, JSON.stringify(intent), {
      siteAddress: "https://dawn-of-man.test",
      background: createExecutionContext(),
    });

    expect(reply).toEqual(rejectedReply("email_not_sent"));
    expect(await databaseRows()).toEqual(before);
    expect(linesLogged()).toEqual([]);
  });

  it("is refused for a guest, a missing token, a forged one and a malformed one", async () => {
    const guest = await makeGuestToken("JustAGuest");
    const before = await databaseRows();

    const replies = [
      await sendAs(guest, "resend_confirmation"),
      await sendSiteIntent({ type: "resend_confirmation", protocolVersion: PROTOCOL_VERSION }),
      await sendAs("f".repeat(64), "resend_confirmation"),
      await sendAs("", "resend_confirmation"),
    ].map(({ reply }) => reply);

    expect(replies).toEqual(
      ["not_registered", "not_logged_in", "invalid_token", "malformed_message"].map(rejectedReply),
    );
    expect(await databaseRows()).toEqual(before);
  });
});

describe("opening a confirmation link", () => {
  it("takes the address from every other account that entered it, and ends their links", async () => {
    const first = await linkSentTo("Slow", "shared@example.com");
    const second = await linkSentTo("Quick", "Shared+q@example.com");

    expect((await confirmWith(second)).reply).toEqual(CONFIRMED);

    expect(await addressOf("Quick")).toEqual({ email: "Shared+q@example.com", email_confirmed: 1 });
    expect(await addressOf("Slow")).toEqual({ email: null, email_confirmed: 0 });
    expect((await confirmWith(first)).reply).toEqual(rejectedReply("link_expired"));
  });

  it("lets only one of two accounts confirm an address at the same time", async () => {
    const links = [
      await linkSentTo("RaceOne", "race@example.com"),
      await linkSentTo("RaceTwo", "race@example.com"),
    ];

    const answers = await Promise.all(links.map(confirmWith));

    const replies = answers.map(({ reply }) => reply);
    expect(replies).toContainEqual(CONFIRMED);
    expect(replies).toContainEqual(rejectedReply("link_expired"));
  });

  it("works once", async () => {
    const link = await linkSentTo("Once", "once@example.com");
    await confirmWith(link);
    const before = await databaseRows();

    expect((await confirmWith(link)).reply).toEqual(rejectedReply("link_expired"));
    expect(await databaseRows()).toEqual(before);
  });

  it("changes nothing after 24 hours", async () => {
    const link = await linkSentTo("Tardy", "tardy@example.com");
    await env.DB.prepare("UPDATE email_links SET expires_at = ?").bind(Date.now()).run();
    const before = await databaseRows();

    expect((await confirmWith(link)).reply).toEqual(rejectedReply("link_expired"));
    expect(await databaseRows()).toEqual(before);
  });

  it.each([
    ["a forged link", "f".repeat(64), "link_expired"],
    ["an empty link", "", "link_expired"],
    ["a link that is not text", 42, "malformed_message"],
    ["no link", undefined, "malformed_message"],
  ])("refuses %s and changes nothing", async (situation, linkToken, reason) => {
    const before = await databaseRows();

    const { status, reply } = await confirmWith(linkToken);

    expect(status).toBe(400);
    expect(reply).toEqual(rejectedReply(reason));
    expect(await databaseRows()).toEqual(before);
  });
});
