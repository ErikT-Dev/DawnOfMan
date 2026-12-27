import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { createMatch } from "../../src/rules/createMatch.ts";
import { createStateFromGiven } from "../../src/rules/createStateFromGiven.ts";
import { rejectedMessage } from "../../src/server/rejectedMessage.ts";
import { viewMessageFor } from "../../src/server/viewMessageFor.ts";
import { ACCOUNT_ID_SCHEMA } from "../../src/shared/ACCOUNT_ID_SCHEMA.ts";
import { ACTION_ID_SCHEMA } from "../../src/shared/ACTION_ID_SCHEMA.ts";
import { sampleChatMessage } from "../../src/shared/testing/sampleChatMessage.ts";
import { findLeaks } from "./findLeaks.ts";
import { findOutOfSightAnswers } from "./findOutOfSightAnswers.ts";

describe("the simulator's checks of the hidden shoreline", () => {
  it("find a place out of sight in any message but the chat", () => {
    const state = createStateFromGiven({
      hexes: [
        { at: "0,0", hex: 2 },
        { at: "1,0", hex: 12, faceDown: true },
        { at: "2,0", hex: 19, faceDown: true },
      ],
      tribes: { 1: { units: [{ at: "0,0" }] }, 2: { units: [] } },
    });
    const hidden = { state, seat: 1 as const, seed: 77, otherTokens: [] };
    const player = { seat: 1 as const, account: v.parse(ACCOUNT_ID_SCHEMA, "a1"), stateVersion: 1 };
    const message = viewMessageFor(state, player, 0);
    const faceDown = { kind: "face_down", at: "2,0" } as const;
    const showing = {
      ...message,
      view: { ...message.view, hexes: [...message.view.hexes, faceDown] },
    };
    const rejected = rejectedMessage(v.parse(ACTION_ID_SCHEMA, "action"), "hex_face_down");
    expect(findLeaks(message, hidden)).toEqual([]);
    expect(findLeaks(showing, hidden)).toEqual([
      {
        id: "views-hide-the-shoreline",
        problem: "a view message to seat 1 holds the place 2,0, which is out of sight",
      },
    ]);
    expect(findLeaks(rejected, hidden)).toEqual([]);
    const placed = { ...rejected, at: "2,0" };
    expect(findLeaks(placed, hidden).map(({ id }) => id)).toEqual(["views-hide-the-shoreline"]);
    const chat = { type: "chat_history", protocolVersion: 1, messages: [], muted: [] } as const;
    expect(findLeaks({ ...chat, messages: [sampleChatMessage("2,0")] }, hidden)).toEqual([]);
  });

  it("find an answer that tells open sea out of sight from undiscovered land", () => {
    const { state } = createMatch(2, 1, 0);
    const land = state.hexes.map(({ at }) => at);
    const answers = findOutOfSightAnswers(state, 0, 5, (checked, action) =>
      checked === state && action.type === "exhaust" && !land.includes(action.at)
        ? { ok: false, error: "cannot_exhaust" }
        : { ok: false, error: "hex_face_down" },
    );
    expect(findOutOfSightAnswers(state, 0, 5)).toEqual([]);
    expect(answers.map(({ id }) => id)).toEqual(["views-hide-the-shoreline"]);
    expect(answers[0]?.problem).toContain("exhaust aimed out of sight at");
  });
});
