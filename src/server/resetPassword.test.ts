import { createExecutionContext, waitOnExecutionContext } from "cloudflare:test";
import { env } from "cloudflare:workers";
import { describe, expect, it } from "vitest";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { DAY_MS } from "./DAY_MS";
import { requestReset } from "./requestReset";
import { SITE_EMAILS_PER_DAY } from "./SITE_EMAILS_PER_DAY";
import { databaseRows } from "./testing/databaseRows";
import { emailsTo } from "./testing/emailsTo";
import { linkTokensTo } from "./testing/linkTokensTo";
import { logInAs } from "./testing/logInAs";
import { registeredToken } from "./testing/registeredToken";
import { rejectedReply } from "./testing/rejectedReply";
import { sendAs } from "./testing/sendAs";
import { sendSiteIntent } from "./testing/sendSiteIntent";
import { tokenOfReply } from "./testing/tokenOfReply";
import { watchConsole } from "./testing/watchConsole";

type SiteAnswer = Awaited<ReturnType<typeof sendSiteIntent>>;

const RESET_REQUESTED = { type: "reset_requested", protocolVersion: PROTOCOL_VERSION };
const NEW_PASSWORD = "mammoth-hunter";

async function askForReset(
  email: unknown,
  fields: Readonly<Record<string, unknown>> = {},
): Promise<SiteAnswer> {
  return sendSiteIntent({
    type: "request_reset",
    protocolVersion: PROTOCOL_VERSION,
    email,
    humanCheck: crypto.randomUUID(),
    ...fields,
  });
}

async function resetWith(linkToken: unknown, password: unknown): Promise<SiteAnswer> {
  return sendSiteIntent({
    type: "reset_password",
    protocolVersion: PROTOCOL_VERSION,
    linkToken,
    password,
  });
}

async function resetLinkFor(username: string): Promise<string> {
  const email = `${username}@example.com`;
  await registeredToken(username, { email, isConfirmed: true });
  await askForReset(email);
  return (await linkTokensTo(email, "reset")).at(-1) ?? "";
}

describe("asking for a reset link", () => {
  it("sends it to the address the account confirmed, however it is typed", async () => {
    await registeredToken("Asker", { email: "asker@example.com", isConfirmed: true });

    const { reply } = await askForReset("ASKER+other@example.com");

    expect(reply).toEqual(RESET_REQUESTED);
    expect(await emailsTo("ASKER+other@example.com")).toEqual([]);
    const [token = "no link"] = await linkTokensTo("asker@example.com", "reset");
    expect(token).not.toBe("no link");
    expect(JSON.stringify(await databaseRows())).not.toContain(token);
  });

  it("answers the same for every address, and only a confirmed one with emails left gets one", async () => {
    await registeredToken("Sure", { email: "sure@example.com", isConfirmed: true });
    await registeredToken("Unsure", { email: "unsure@example.com" });
    await registeredToken("Unreached", {
      email: "undeliverable+reset@example.com",
      isConfirmed: true,
    });
    for (let request = 0; request < 3; request += 1) {
      await askForReset("sure@example.com");
    }
    const before = await databaseRows();
    const linesLogged = watchConsole();

    const answers = [
      await askForReset("sure@example.com"),
      await askForReset("unsure@example.com"),
      await askForReset("nobody@example.com"),
      await askForReset("undeliverable+reset@example.com"),
    ];

    expect(answers).toEqual(answers.map(() => ({ status: 200, reply: RESET_REQUESTED })));
    expect(await emailsTo("sure@example.com")).toHaveLength(3);
    expect(await emailsTo("unsure@example.com")).toEqual([]);
    expect(await emailsTo("nobody@example.com")).toEqual([]);
    expect(await databaseRows()).toEqual(before);
    expect(linesLogged()).toEqual([["The email service did not take a password reset email."]]);
  });

  it("answers before the account is looked up, and logs a failure without the address", async () => {
    const lookup = new AbortController();
    const failedLookup = new Promise<never>((resolve, reject) => {
      lookup.signal.addEventListener("abort", () => {
        reject(new Error("no answer about slow@example.com"));
      });
    });
    const context = createExecutionContext();
    const latestLookup = setTimeout(() => {
      lookup.abort();
    }, 1000);
    const linesLogged = watchConsole();
    const database = new Proxy(env.DB, {
      get: (db, name): unknown =>
        name === "prepare"
          ? (query: string) =>
              query.includes("FROM accounts")
                ? { bind: () => ({ first: () => failedLookup }) }
                : db.prepare(query)
          : Reflect.get(db, name),
    });

    const reply = await requestReset(
      { ...env, DB: database },
      {
        type: "request_reset",
        protocolVersion: PROTOCOL_VERSION,
        email: "slow@example.com",
        humanCheck: crypto.randomUUID(),
      },
      { siteAddress: "https://dawn-of-man.test", background: context },
    );

    clearTimeout(latestLookup);
    expect(lookup.signal.aborted).toBe(false);
    expect(reply).toEqual(RESET_REQUESTED);
    lookup.abort();
    await waitOnExecutionContext(context);
    expect(linesLogged()).toEqual([["A password reset could not be finished."]]);
  });

  it("is refused for every address alike once the site has sent its emails of the day", async () => {
    await registeredToken("Capped", { email: "capped@example.com", isConfirmed: true });
    await env.DB.prepare(
      `WITH RECURSIVE numbers (number) AS (SELECT 1 UNION ALL SELECT number + 1 FROM numbers
WHERE number < ?1) INSERT INTO sent_emails (id, account_id, address_hash, day_ends_at)
SELECT 'cap-' || number, 'cap-' || number, 'cap-' || number, ?2 FROM numbers`,
    )
      .bind(SITE_EMAILS_PER_DAY, Date.now() + DAY_MS)
      .run();

    const replies = [
      await askForReset("capped@example.com"),
      await askForReset("nobody@example.com"),
    ].map(({ reply }) => reply);

    await env.DB.prepare("DELETE FROM sent_emails WHERE id LIKE 'cap-%'").run();
    expect(replies).toEqual(["site_daily_cap", "site_daily_cap"].map(rejectedReply));
  });

  it("is refused with its reason and changes nothing", async () => {
    await registeredToken("Refused", { email: "refused@example.com", isConfirmed: true });
    const before = await databaseRows();

    const replies = [
      await askForReset("not an address"),
      await askForReset("refused@example.com", { humanCheck: undefined }),
      await askForReset(42),
    ].map(({ reply }) => reply);

    expect(replies).toEqual(
      ["email_invalid", "human_check_failed", "malformed_message"].map(rejectedReply),
    );
    expect(await databaseRows()).toEqual(before);
  });
});

describe("setting a new password", () => {
  it("ends every login, starts a new one and lets the player log in with it, logging nothing", async () => {
    const email = "resetter@example.com";
    const oldToken = await registeredToken("Resetter", { email, isConfirmed: true });
    const linesLogged = watchConsole();
    await askForReset(email);
    const [link] = await linkTokensTo(email, "reset");

    const { reply } = await resetWith(link, NEW_PASSWORD);

    expect(reply).toMatchObject({ type: "logged_in", view: { username: "Resetter" } });
    expect((await sendAs(oldToken, "open_site")).reply).toEqual(rejectedReply("invalid_token"));
    expect((await sendAs(tokenOfReply(reply), "open_site")).reply).toMatchObject({
      type: "site_view",
    });
    expect((await logInAs("Resetter", NEW_PASSWORD)).reply).toMatchObject({ type: "logged_in" });
    expect(linesLogged()).toEqual([]);
  });

  it("happens once when a link is opened twice at the same time", async () => {
    const link = await resetLinkFor("Hasty");

    const answers = await Promise.all([
      resetWith(link, NEW_PASSWORD),
      resetWith(link, "other-password"),
    ]);

    const replies = answers.map(({ reply }) => reply);
    expect(replies).toContainEqual(rejectedReply("link_expired"));
    expect(replies).toContainEqual(expect.objectContaining({ type: "logged_in" }));
  });

  it("refuses a short password and a link that is late, forged, of another kind or malformed", async () => {
    const late = await resetLinkFor("Late");
    await env.DB.prepare("UPDATE email_links SET expires_at = ?").bind(Date.now()).run();
    const good = await resetLinkFor("Shorty");
    const token = await registeredToken("Mixer", { email: "mixer@example.com" });
    await sendAs(token, "resend_confirmation");
    const [confirmLink] = await linkTokensTo("mixer@example.com", "confirm");
    const before = await databaseRows();

    const replies = [
      await resetWith(good, "short"),
      await resetWith(late, NEW_PASSWORD),
      await resetWith("f".repeat(64), NEW_PASSWORD),
      await resetWith(confirmLink, NEW_PASSWORD),
      await resetWith(42, NEW_PASSWORD),
      await resetWith(good, undefined),
    ].map(({ reply }) => reply);

    expect(replies).toEqual(
      [
        "password_invalid",
        "link_expired",
        "link_expired",
        "link_expired",
        "malformed_message",
        "malformed_message",
      ].map(rejectedReply),
    );
    expect(await databaseRows()).toEqual(before);
  });
});
