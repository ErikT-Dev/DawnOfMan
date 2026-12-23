import { env } from "cloudflare:workers";
import { describe, expect, it } from "vitest";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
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

    expect(reply).toEqual({ type: "reset_requested", protocolVersion: PROTOCOL_VERSION });
    expect(await emailsTo("ASKER+other@example.com")).toEqual([]);
    const [token = "no link"] = await linkTokensTo("asker@example.com", "reset");
    expect(token).not.toBe("no link");
    expect(JSON.stringify(await databaseRows())).not.toContain(token);
  });

  it("is refused with its reason and changes nothing", async () => {
    await registeredToken("Unsure", { email: "unsure@example.com" });
    await registeredToken("Unreached", {
      email: "undeliverable+reset@example.com",
      isConfirmed: true,
    });
    const before = await databaseRows();

    const replies = [
      await askForReset("unsure@example.com"),
      await askForReset("nobody@example.com"),
      await askForReset("undeliverable+reset@example.com"),
      await askForReset("not an address"),
      await askForReset("unsure@example.com", { humanCheck: undefined }),
      await askForReset(42),
    ].map(({ reply }) => reply);

    expect(replies).toEqual(
      [
        "email_not_confirmed",
        "email_not_confirmed",
        "email_not_sent",
        "email_invalid",
        "human_check_failed",
        "malformed_message",
      ].map(rejectedReply),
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
