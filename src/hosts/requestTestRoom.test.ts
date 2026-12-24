import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { SESSION_TOKEN_ENTRY } from "../shared/SESSION_TOKEN_ENTRY";
import { requestTestRoom } from "./requestTestRoom";
import type { TestRoomFailure } from "./TestRoomFailure";

const REQUEST = {
  secret: "s",
  token: v.parse(SESSION_TOKEN_ENTRY, "token-of-ann"),
  size: 3,
} as const;

async function resultOf(status: number, reply: object | string): Promise<TestRoomFailure | null> {
  const text = typeof reply === "string" ? reply : JSON.stringify(reply);
  return requestTestRoom(
    async () => Promise.resolve({ status, text: async () => Promise.resolve(text) }),
    REQUEST,
  );
}

function rejected(reason: string): object {
  return { type: "rejected", protocolVersion: PROTOCOL_VERSION, actionId: null, reason };
}

describe("requestTestRoom", () => {
  it("sends the secret in the header only", async () => {
    const sent: Array<unknown> = [];
    await requestTestRoom(async (url, init) => {
      sent.push({ url, ...init });
      return Promise.reject(new Error("offline"));
    }, REQUEST);
    expect(sent).toEqual([
      {
        url: "/site/test-rooms",
        method: "POST",
        headers: { Authorization: "Bearer s" },
        body: JSON.stringify({
          type: "create_test_room",
          protocolVersion: PROTOCOL_VERSION,
          token: "token-of-ann",
          size: 3,
        }),
      },
    ]);
  });

  it("says why no test room was created", async () => {
    expect(await resultOf(404, "Not found")).toBe("wrong_secret");
    expect(await resultOf(400, rejected("already_busy"))).toBe("already_busy");
    expect(await resultOf(400, rejected("wrong_protocol_version"))).toBe("outdated");
    expect(await resultOf(500, "broken")).toBe("unreachable");
    expect(await requestTestRoom(async () => Promise.reject(new Error("x")), REQUEST)).toBe(
      "unreachable",
    );
  });
});
