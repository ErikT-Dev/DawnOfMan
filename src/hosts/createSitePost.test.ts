import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { SESSION_TOKEN_ENTRY } from "../shared/SESSION_TOKEN_ENTRY";
import { createSitePost } from "./createSitePost";
import type { SiteFetch } from "./SiteFetch";

const OPEN_SITE = {
  type: "open_site",
  protocolVersion: PROTOCOL_VERSION,
  token: v.parse(SESSION_TOKEN_ENTRY, "token-of-ann"),
} as const;

const SITE_VIEW = {
  type: "site_view",
  protocolVersion: PROTOCOL_VERSION,
  view: {
    account: "account-of-ann",
    username: "Ann",
    icon: { picture: "owl", color: "#ffffff", background: "#1a1a1a" },
    isRegistered: false,
    email: null,
    room: null,
    savedGames: [],
  },
};

async function failing(): ReturnType<SiteFetch> {
  return Promise.reject(new Error("offline"));
}

function answering(text: string, sent: Array<unknown> = []): SiteFetch {
  return async (url, init) => {
    sent.push({ url, ...init });
    return Promise.resolve({ text: async () => Promise.resolve(text) });
  };
}

describe("createSitePost", () => {
  it("posts the intent as JSON to the site address and reads the reply", async () => {
    const sent: Array<unknown> = [];
    const post = createSitePost(answering(JSON.stringify(SITE_VIEW), sent));
    expect(await post(OPEN_SITE)).toEqual({ ok: true, value: SITE_VIEW });
    expect(sent).toEqual([{ url: "/api/site", method: "POST", body: JSON.stringify(OPEN_SITE) }]);
  });

  it("passes a rejection on as a reply", async () => {
    const rejected = {
      type: "rejected",
      protocolVersion: PROTOCOL_VERSION,
      actionId: null,
      reason: "room_not_found",
    };
    const post = createSitePost(answering(JSON.stringify(rejected)));
    expect(await post(OPEN_SITE)).toEqual({ ok: true, value: rejected });
  });

  it("reports the page as outdated when the server rejects its protocol version", async () => {
    const rejected = {
      type: "rejected",
      protocolVersion: PROTOCOL_VERSION,
      actionId: null,
      reason: "wrong_protocol_version",
    };
    const post = createSitePost(answering(JSON.stringify(rejected)));
    expect(await post(OPEN_SITE)).toEqual({ ok: false, error: "outdated" });
  });

  it("reports the page as outdated when the reply has another protocol version", async () => {
    const newer = { ...SITE_VIEW, protocolVersion: PROTOCOL_VERSION + 1 };
    const post = createSitePost(answering(JSON.stringify(newer)));
    expect(await post(OPEN_SITE)).toEqual({ ok: false, error: "outdated" });
  });

  it("reports the site as unreachable when the request fails or the reply is unreadable", async () => {
    expect(await createSitePost(failing)(OPEN_SITE)).toEqual({ ok: false, error: "unreachable" });
    expect(await createSitePost(answering("<html>"))(OPEN_SITE)).toEqual({
      ok: false,
      error: "unreachable",
    });
  });
});
