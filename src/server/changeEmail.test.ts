import { env } from "cloudflare:workers";
import { describe, expect, it } from "vitest";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { confirmWith } from "./testing/confirmWith";
import { databaseRows } from "./testing/databaseRows";
import { emailsTo } from "./testing/emailsTo";
import { linkTokensTo } from "./testing/linkTokensTo";
import { makeGuestToken } from "./testing/makeGuestToken";
import { registeredToken } from "./testing/registeredToken";
import { rejectedReply } from "./testing/rejectedReply";
import { sendAs } from "./testing/sendAs";
import { sendSiteIntent } from "./testing/sendSiteIntent";

async function addressesOf(username: string): Promise<unknown> {
  return env.DB.prepare(
    "SELECT email, email_confirmed, pending_email FROM accounts WHERE username = ?",
  )
    .bind(username)
    .first();
}

describe("changing the address", () => {
  it("keeps the old one until the new one is confirmed, and asks again for the new one", async () => {
    const token = await registeredToken("Mover", { email: "mover@example.com", isConfirmed: true });

    await sendAs(token, "change_email", { email: "moved@example.com" });
    await sendAs(token, "resend_confirmation");

    expect(await addressesOf("Mover")).toEqual({
      email: "mover@example.com",
      email_confirmed: 1,
      pending_email: "moved@example.com",
    });
    const [older, newer] = await linkTokensTo("moved@example.com", "confirm");
    expect((await confirmWith(older)).reply).toEqual(rejectedReply("link_expired"));
    expect((await confirmWith(newer)).reply).toMatchObject({ type: "email_confirmed" });
    expect(await addressesOf("Mover")).toEqual({
      email: "moved@example.com",
      email_confirmed: 1,
      pending_email: null,
    });
  });

  it("back to the unconfirmed address of the account ends the pending change", async () => {
    const token = await registeredToken("Wavering", { email: "first@example.com" });
    await sendAs(token, "change_email", { email: "second@example.com" });

    await sendAs(token, "change_email", { email: "first@example.com" });

    expect(await addressesOf("Wavering")).toEqual({
      email: "first@example.com",
      email_confirmed: 0,
      pending_email: null,
    });
    const [link] = await linkTokensTo("second@example.com", "confirm");
    expect((await confirmWith(link)).reply).toEqual(rejectedReply("link_expired"));
  });

  it("to an address in use answers the same and ends the link of the change before", async () => {
    await registeredToken("Owner", { email: "owned@example.com", isConfirmed: true });
    const token = await registeredToken("Wisher", { email: "wisher@example.com" });
    const free = await sendAs(token, "change_email", { email: "free@example.com" });

    const inUse = await sendAs(token, "change_email", { email: "owned@example.com" });

    expect(inUse).toEqual(free);
    expect((await emailsTo("owned@example.com")).map(({ subject }) => subject)).toEqual([
      "Your email address is already in use on Dawn of Man",
    ]);
    const [link] = await linkTokensTo("free@example.com", "confirm");
    expect((await confirmWith(link)).reply).toEqual(rejectedReply("link_expired"));
  });

  it("loses the pending address when another account confirms it first", async () => {
    const slow = await registeredToken("Slower", {
      email: "slower@example.com",
      isConfirmed: true,
    });
    const quick = await registeredToken("Quicker", { email: "wanted@example.com" });
    await sendAs(slow, "change_email", { email: "Wanted+s@example.com" });
    await sendAs(quick, "resend_confirmation");
    const [slowLink] = await linkTokensTo("Wanted+s@example.com", "confirm");
    const [quickLink] = await linkTokensTo("wanted@example.com", "confirm");

    await confirmWith(quickLink);

    expect(await addressesOf("Slower")).toEqual({
      email: "slower@example.com",
      email_confirmed: 1,
      pending_email: null,
    });
    expect((await confirmWith(slowLink)).reply).toEqual(rejectedReply("link_expired"));
  });

  it("is refused with its reason and changes nothing", async () => {
    const token = await registeredToken("Refused", { email: "refused@example.com" });
    const guest = await makeGuestToken("GuestMover");
    const email = "new@example.com";
    const before = await databaseRows();

    const replies = [
      await sendAs(token, "change_email", { email: "undeliverable+move@example.com" }),
      await sendAs(token, "change_email", { email: "no address" }),
      await sendAs(token, "change_email", { email, humanCheck: "refused" }),
      await sendAs(token, "change_email", { email: 42 }),
      await sendAs(guest, "change_email", { email }),
      await sendAs("f".repeat(64), "change_email", { email }),
      await sendSiteIntent({ type: "change_email", protocolVersion: PROTOCOL_VERSION, email }),
    ].map(({ reply }) => reply);

    expect(replies).toEqual(
      [
        "email_not_sent",
        "email_invalid",
        "human_check_failed",
        "malformed_message",
        "not_registered",
        "invalid_token",
        "not_logged_in",
      ].map(rejectedReply),
    );
    expect(await databaseRows()).toEqual(before);
  });
});
