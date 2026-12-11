import { describe, expect, it } from "vitest";
import { parseClientMessage } from "./parseClientMessage";
import { PROTOCOL_VERSION } from "./PROTOCOL_VERSION";

const ENVELOPE = { protocolVersion: PROTOCOL_VERSION, token: "token-1" };
const ACTION_ENVELOPE = { ...ENVELOPE, actionId: "a1", stateVersion: 3 };

function parse(message: unknown): ReturnType<typeof parseClientMessage> {
  return parseClientMessage(JSON.stringify(message));
}

describe("parseClientMessage", () => {
  it("reads a move with every message field", () => {
    const move = { ...ACTION_ENVELOPE, type: "move", from: "0,0", to: "1,-1" };
    expect(parse(move)).toEqual({ ok: true, value: move });
  });

  it("reads an end of turn, a resync and a chat message", () => {
    const messages = [
      { ...ACTION_ENVELOPE, type: "end_turn" },
      { ...ENVELOPE, type: "resync" },
      { ...ENVELOPE, type: "send_chat", text: "hello" },
    ];
    expect(messages.map(parse)).toEqual(messages.map((value) => ({ ok: true, value })));
  });

  it("rejects text that is not JSON as malformed", () => {
    expect(parseClientMessage("{not json")).toEqual({ ok: false, error: "malformed_message" });
  });

  it("rejects a message without a type as malformed", () => {
    expect(parse({ ...ACTION_ENVELOPE, from: "0,0" })).toEqual({
      ok: false,
      error: "malformed_message",
    });
    expect(parse([1, 2])).toEqual({ ok: false, error: "malformed_message" });
  });

  it("rejects a move that lacks a field as malformed", () => {
    expect(parseClientMessage('{"type":"move","from":"0,0"}')).toEqual({
      ok: false,
      error: "malformed_message",
    });
  });

  it("rejects a move whose hex is not a position as malformed", () => {
    expect(parse({ ...ACTION_ENVELOPE, type: "move", from: "0,0", to: "north" })).toEqual({
      ok: false,
      error: "malformed_message",
    });
  });

  it("rejects an action without an action id or state version as malformed", () => {
    expect(parse({ ...ENVELOPE, type: "end_turn" })).toEqual({
      ok: false,
      error: "malformed_message",
    });
  });

  it("rejects an unknown action", () => {
    expect(parseClientMessage('{"type":"teleport","from":"0,0","to":"4,0"}')).toEqual({
      ok: false,
      error: "unknown_action",
    });
  });

  it("rejects an older or unknown protocol version before reading the action", () => {
    const older = { ...ACTION_ENVELOPE, protocolVersion: PROTOCOL_VERSION - 1, type: "teleport" };
    const unknown = { ...ACTION_ENVELOPE, protocolVersion: "x", type: "end_turn" };
    expect([parse(older), parse(unknown)]).toEqual([
      { ok: false, error: "wrong_protocol_version" },
      { ok: false, error: "wrong_protocol_version" },
    ]);
  });
});
