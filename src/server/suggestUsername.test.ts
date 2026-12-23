import { env } from "cloudflare:workers";
import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { isValidUsername } from "./isValidUsername";
import { suggestUsername } from "./suggestUsername";
import { databaseRows } from "./testing/databaseRows";
import { makeGuestToken } from "./testing/makeGuestToken";
import { sendSiteIntent } from "./testing/sendSiteIntent";
import { USERNAME_FIRST_WORDS } from "./USERNAME_FIRST_WORDS";
import { USERNAME_LAST_WORDS } from "./USERNAME_LAST_WORDS";
import { USERNAME_MIDDLE_WORDS } from "./USERNAME_MIDDLE_WORDS";

const VISITOR_VIEW_SCHEMA = v.strictObject({
  type: v.literal("visitor_view"),
  protocolVersion: v.literal(PROTOCOL_VERSION),
  suggestedUsername: v.string(),
});

function longestOf(words: ReadonlyArray<string>): string {
  return words.reduce((longest, word) => (word.length > longest.length ? word : longest), "");
}

function namesInTurn(names: ReadonlyArray<string>): () => string {
  const left = names[Symbol.iterator]();
  return () => String(left.next().value ?? names.at(-1));
}

describe("suggesting a username", () => {
  it("answers a visitor who opens the site with a name of three words and changes nothing", async () => {
    const before = await databaseRows();

    const { status, reply } = await sendSiteIntent({
      type: "open_site",
      protocolVersion: PROTOCOL_VERSION,
    });

    expect(status).toBe(200);
    const { suggestedUsername } = v.parse(VISITOR_VIEW_SCHEMA, reply);
    expect(suggestedUsername).toMatch(/^[A-Z][a-z]+ [A-Z][a-z]+ [A-Z][a-z]+$/u);
    expect(isValidUsername(suggestedUsername)).toBe(true);
    expect(await databaseRows()).toEqual(before);
  });

  it("keeps the longest name it can make within the rules for usernames", () => {
    const longest = [USERNAME_FIRST_WORDS, USERNAME_MIDDLE_WORDS, USERNAME_LAST_WORDS]
      .map(longestOf)
      .join(" ");

    expect(longest).toHaveLength(20);
    expect(isValidUsername(longest)).toBe(true);
  });

  it("passes over a taken name, whatever its capital letters", async () => {
    await makeGuestToken("SWIFT river hunter");

    const name = await suggestUsername(
      env.DB,
      namesInTurn(["Swift River Hunter", "Calm Lake Scout"]),
    );

    expect(name).toBe("Calm Lake Scout");
  });

  it("suggests a word with a number when every name it tried is taken", async () => {
    await makeGuestToken("Old Oak Elder");

    const name = await suggestUsername(env.DB, () => "Old Oak Elder");

    expect(name).toMatch(/^[A-Z][a-z]+ [0-9]{1,9}$/u);
    expect(isValidUsername(name)).toBe(true);
  });
});
