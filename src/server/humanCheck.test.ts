import { createExecutionContext } from "cloudflare:test";
import { env, exports } from "cloudflare:workers";
import { describe, expect, it } from "vitest";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { handleSiteIntent } from "./handleSiteIntent";
import { humanCheckSettingsOf } from "./humanCheckSettingsOf";
import { databaseRows } from "./testing/databaseRows";
import { makeGuestToken } from "./testing/makeGuestToken";
import { rejectedReply } from "./testing/rejectedReply";
import { sendAs } from "./testing/sendAs";
import { sendSiteIntent } from "./testing/sendSiteIntent";

const NOWHERE = "http://127.0.0.1:1";
const TOO_LONG = "x".repeat(2049);

function guestIntent(username: string, humanCheck?: string): Readonly<Record<string, unknown>> {
  return { type: "make_guest", protocolVersion: PROTOCOL_VERSION, username, humanCheck };
}

describe("the human check", () => {
  it.each([
    ["missing", undefined, "human_check_failed"],
    ["refused", "refused", "human_check_failed"],
    ["longer than a token can be", TOO_LONG, "malformed_message"],
  ])("makes no guest when it is %s", async (situation, humanCheck, reason) => {
    const before = await databaseRows();

    const { reply } = await sendSiteIntent(guestIntent("Robot", humanCheck));

    expect(reply).toEqual(rejectedReply(reason));
    expect(await databaseRows()).toEqual(before);
  });

  it.each([
    ["missing", undefined],
    ["refused", "refused"],
  ])("creates no room when it is %s", async (situation, humanCheck) => {
    const token = await makeGuestToken(`Maker-${situation}`);
    const before = await databaseRows();

    const { reply } = await sendAs(token, "create_room", { isPublic: false, size: 2, humanCheck });

    expect(reply).toEqual(rejectedReply("human_check_failed"));
    expect(await databaseRows()).toEqual(before);
  });

  it("passes once for each token", async () => {
    const humanCheck = crypto.randomUUID();
    await sendSiteIntent(guestIntent("Once", humanCheck));

    const { reply } = await sendSiteIntent(guestIntent("Twice", humanCheck));

    expect(reply).toEqual(rejectedReply("human_check_failed"));
  });

  it("is not used up by a username that is not valid", async () => {
    const humanCheck = crypto.randomUUID();
    const invalid = await sendSiteIntent(guestIntent("x", humanCheck));

    const { reply } = await sendSiteIntent(guestIntent("Corrected", humanCheck));

    expect(invalid.reply).toEqual(rejectedReply("username_invalid"));
    expect(reply).toMatchObject({ type: "guest_made" });
  });

  it.each([
    ["the check cannot be reached", { TURNSTILE_ADDRESS: NOWHERE }],
    ["the check knows another secret", { TURNSTILE_SECRET_KEY: "another-secret" }],
    ["the site has no secret", { TURNSTILE_SECRET_KEY: "" }],
  ])("fails when %s", async (situation, settings) => {
    const intent = guestIntent("Stranded", crypto.randomUUID());
    const before = await databaseRows();

    const reply = await handleSiteIntent({ ...env, ...settings }, JSON.stringify(intent), {
      siteAddress: "https://dawn-of-man.test",
      background: createExecutionContext(),
    });

    expect(reply).toEqual(rejectedReply("human_check_failed"));
    expect(await databaseRows()).toEqual(before);
  });
});

describe("the settings of the human check", () => {
  it("name the site key and the script, and never the secret", async () => {
    const response = await exports.default.fetch("https://dawn-of-man.test/api/human-check");
    const settings = await response.json<object | null>();

    expect(Object.keys(settings ?? {})).toEqual(["siteKey", "scriptUrl"]);
    expect(settings).toMatchObject({ siteKey: "1x00000000000000000000AA" });
  });

  it("use Cloudflare's own address unless another is set", () => {
    expect(humanCheckSettingsOf({ TURNSTILE_SITE_KEY: "key" })).toEqual({
      siteKey: "key",
      scriptUrl: "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit",
    });
  });

  it("are absent while the site has no key", () => {
    expect(humanCheckSettingsOf({})).toBeNull();
  });
});
