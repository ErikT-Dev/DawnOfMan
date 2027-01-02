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

  it("reads the steps of a scouting and rejects one without its hex as malformed", () => {
    const steps = [
      { ...ACTION_ENVELOPE, type: "start_scouting", unit: "0,0", at: "1,0" },
      { ...ACTION_ENVELOPE, type: "uncover", at: "1,-1" },
      { ...ACTION_ENVELOPE, type: "finish_scouting", moveTo: "1,0" },
      { ...ACTION_ENVELOPE, type: "finish_scouting" },
    ];
    const outOfShape = [
      { ...ACTION_ENVELOPE, type: "start_scouting", unit: "0,0" },
      { ...ACTION_ENVELOPE, type: "uncover", at: "here" },
      { ...ACTION_ENVELOPE, type: "finish_scouting", moveTo: null },
    ];
    expect(steps.map(parse)).toEqual(steps.map((value) => ({ ok: true, value })));
    expect(outOfShape.map(parse)).toEqual(
      outOfShape.map(() => ({ ok: false, error: "malformed_message" })),
    );
  });

  it("reads a create and a train", () => {
    const messages = [
      { ...ACTION_ENVELOPE, type: "create", parents: ["0,0", "1,0"], at: "1,-1" },
      { ...ACTION_ENVELOPE, type: "train", at: "0,0" },
    ];
    expect(messages.map(parse)).toEqual(messages.map((value) => ({ ok: true, value })));
  });

  it("reads a build, an upgrade and a rebuild of a settlement", () => {
    const messages = [
      { ...ACTION_ENVELOPE, type: "build", at: "0,0", helper: "1,0" },
      { ...ACTION_ENVELOPE, type: "upgrade", at: "0,0", helper: "1,0" },
      { ...ACTION_ENVELOPE, type: "rebuild", at: "0,0", helper: "1,0", level: "village" },
    ];
    expect(messages.map(parse)).toEqual(messages.map((value) => ({ ok: true, value })));
  });

  it("rejects a rebuild of a level that does not exist as malformed", () => {
    const rebuild = {
      ...ACTION_ENVELOPE,
      type: "rebuild",
      at: "0,0",
      helper: "1,0",
      level: "town",
    };
    expect(parse(rebuild)).toEqual({ ok: false, error: "malformed_message" });
  });

  it("rejects an action id kept for the room's time-outs as malformed and reads one that only contains it", () => {
    const reserved = { ...ACTION_ENVELOPE, actionId: "server:time-out-1-1", type: "end_turn" };
    const contained = { ...ACTION_ENVELOPE, actionId: "a-server:1", type: "end_turn" };
    expect([parse(reserved), parse(contained)]).toEqual([
      { ok: false, error: "malformed_message" },
      { ok: true, value: contained },
    ]);
  });

  it("reads a domestication and rejects one of an unknown kind as malformed", () => {
    const domestication = {
      ...ACTION_ENVELOPE,
      type: "domesticate",
      kind: "grains",
      unit: "1,0",
      at: "0,0",
    };
    expect(parse(domestication)).toEqual({ ok: true, value: domestication });
    expect(parse({ ...domestication, kind: "fish" })).toEqual({
      ok: false,
      error: "malformed_message",
    });
  });

  it("reads a tradition with and without a hex and rejects an unknown one as malformed", () => {
    const tradition = { ...ACTION_ENVELOPE, type: "adopt_tradition", tradition: "Better storage" };
    const homeTerrain = { ...tradition, tradition: "Choose home terrain", at: "0,0" };
    expect(parse(tradition)).toEqual({ ok: true, value: tradition });
    expect(parse(homeTerrain)).toEqual({ ok: true, value: homeTerrain });
    expect(parse({ ...tradition, tradition: "Better hunting" })).toEqual({
      ok: false,
      error: "malformed_message",
    });
  });

  it("reads a spirit guidance and rejects a number that is not one as malformed", () => {
    const guidance = { ...ACTION_ENVELOPE, type: "receive_spirit_guidance", number: 11 };
    expect(parse(guidance)).toEqual({ ok: true, value: guidance });
    expect(parse({ ...guidance, number: 12 })).toEqual({ ok: false, error: "malformed_message" });
  });

  it("reads an attack that takes a settlement and rejects another conquest choice as malformed", () => {
    const attack = {
      ...ACTION_ENVELOPE,
      type: "attack",
      from: "0,0",
      to: "1,0",
      settlement: "take",
    };
    expect(parse(attack)).toEqual({ ok: true, value: attack });
    expect(parse({ ...attack, settlement: "burn" })).toEqual({
      ok: false,
      error: "malformed_message",
    });
  });

  it("reads a forage with and without a resource to give up", () => {
    const messages = [
      { ...ACTION_ENVELOPE, type: "forage", at: "0,0" },
      { ...ACTION_ENVELOPE, type: "forage", at: "0,0", makeRoom: "Skill" },
    ];
    expect(messages.map(parse)).toEqual(messages.map((value) => ({ ok: true, value })));
  });

  it("reads an exhaust and a recover of a hex", () => {
    const messages = [
      { ...ACTION_ENVELOPE, type: "exhaust", at: "1,0" },
      { ...ACTION_ENVELOPE, type: "recover", at: "1,0" },
    ];
    expect(messages.map(parse)).toEqual(messages.map((value) => ({ ok: true, value })));
  });

  it("reads a trade with another seat", () => {
    const message = { ...ACTION_ENVELOPE, type: "trade", with: 2, gain: "Food" };
    expect(parse(message)).toEqual({ ok: true, value: message });
  });

  it("reads taking a card from the row", () => {
    const message = { ...ACTION_ENVELOPE, type: "take_card", card: 12 };
    expect(parse(message)).toEqual({ ok: true, value: message });
  });

  it("refuses a card number that is not a whole number above 0", () => {
    const message = { ...ACTION_ENVELOPE, type: "steal_card", card: 0 };
    expect(parse(message)).toEqual({ ok: false, error: "malformed_message" });
  });

  it("reads a discovery of two techs", () => {
    const message = { ...ACTION_ENVELOPE, type: "discover", techs: ["Learning", "Curiosity"] };
    expect(parse(message)).toEqual({ ok: true, value: message });
  });

  it("refuses a discovery whose techs are not names", () => {
    const message = { ...ACTION_ENVELOPE, type: "discover", techs: [1, 2] };
    expect(parse(message)).toEqual({ ok: false, error: "malformed_message" });
  });

  it("reads a mastering of a tech, a card and an age", () => {
    const messages = [
      { ...ACTION_ENVELOPE, type: "master", target: { kind: "tech", tech: "Eating Earth" } },
      { ...ACTION_ENVELOPE, type: "master", target: { kind: "card", card: 1 } },
      { ...ACTION_ENVELOPE, type: "master", target: { kind: "age", age: 2 } },
    ];
    expect(messages.map(parse)).toEqual(messages.map((value) => ({ ok: true, value })));
  });

  it("reads an ability, a purchase and a later choice", () => {
    const messages = [
      { ...ACTION_ENVELOPE, type: "use_ability", tech: "Wide Diet", unit: "0,0" },
      {
        ...ACTION_ENVELOPE,
        type: "use_ability",
        tech: "Horse Messenger",
        choice: "Morale",
        makeRoom: "Skill",
      },
      { ...ACTION_ENVELOPE, type: "pay", tech: "Plant Breeding" },
      { ...ACTION_ENVELOPE, type: "choose_later", tech: "Gathering", choice: "Berry Eating" },
    ];
    expect(messages.map(parse)).toEqual(messages.map((value) => ({ ok: true, value })));
  });

  it("refuses a later choice without its choice", () => {
    const message = { ...ACTION_ENVELOPE, type: "choose_later", tech: "Gathering" };
    expect(parse(message)).toEqual({ ok: false, error: "malformed_message" });
  });

  it("refuses a mastering without a target", () => {
    const message = { ...ACTION_ENVELOPE, type: "master", target: { kind: "age" } };
    expect(parse(message)).toEqual({ ok: false, error: "malformed_message" });
  });

  it("reads a hunt on a hex", () => {
    const message = { ...ACTION_ENVELOPE, type: "hunt", at: "1,0" };
    expect(parse(message)).toEqual({ ok: true, value: message });
  });

  it("reads an attack with and without a resource to give up", () => {
    const messages = [
      { ...ACTION_ENVELOPE, type: "attack", from: "0,0", to: "1,0" },
      { ...ACTION_ENVELOPE, type: "attack", from: "0,0", to: "1,0", makeRoom: "Skill" },
    ];
    expect(messages.map(parse)).toEqual(messages.map((value) => ({ ok: true, value })));
  });

  it("rejects a create without exactly two parents as malformed", () => {
    const create = { ...ACTION_ENVELOPE, type: "create", at: "1,-1" };
    expect([
      parse({ ...create, parents: ["0,0"] }),
      parse({ ...create, parents: ["0,0", "1,0", "2,0"] }),
    ]).toEqual([
      { ok: false, error: "malformed_message" },
      { ok: false, error: "malformed_message" },
    ]);
  });

  it("rejects a whole scouting in one message, as older pages sent it, as unknown", () => {
    const scout = { ...ACTION_ENVELOPE, type: "scout", unit: "0,0", reveal: ["1,0"] };
    expect(parse(scout)).toEqual({ ok: false, error: "unknown_action" });
  });

  it("reads the actions on the tribe's tracks", () => {
    const messages = [
      { ...ACTION_ENVELOPE, type: "influence_to_craft" },
      { ...ACTION_ENVELOPE, type: "spend_experience", box: 3 },
      { ...ACTION_ENVELOPE, type: "spend_experience", box: 1, makeRoom: "Skill" },
      { ...ACTION_ENVELOPE, type: "clear_marks" },
      { ...ACTION_ENVELOPE, type: "undo" },
      { ...ACTION_ENVELOPE, type: "lose_unit", at: "-1,0" },
    ];
    expect(messages.map(parse)).toEqual(messages.map((value) => ({ ok: true, value })));
  });

  it("reads an order of units and settlements and rejects one that is no list of their numbers", () => {
    const change = { ...ACTION_ENVELOPE, type: "change_order" };
    const read = { ...change, order: [2, 1, 3] };
    expect(parse(read)).toEqual({ ok: true, value: read });
    const outOfShape = [undefined, "1,2", ["0,0"], [0], [1.5], [null]];
    expect(outOfShape.map((order) => parse({ ...change, order }))).toEqual(
      outOfShape.map(() => ({ ok: false, error: "malformed_message" })),
    );
  });

  it("rejects an experience box or a resource that does not exist as malformed", () => {
    const spend = { ...ACTION_ENVELOPE, type: "spend_experience" };
    expect([parse({ ...spend, box: 2 }), parse({ ...spend, box: 1, makeRoom: "Food" })]).toEqual([
      { ok: false, error: "malformed_message" },
      { ok: false, error: "malformed_message" },
    ]);
  });

  it("reads an end of turn, a resync, the chat and a rematch", () => {
    const messages = [
      { ...ACTION_ENVELOPE, type: "end_turn" },
      { ...ENVELOPE, type: "resync" },
      { ...ENVELOPE, type: "send_chat", actionId: "a1", text: "hello" },
      { ...ENVELOPE, type: "mute", actionId: "a1", player: 2 },
      { ...ENVELOPE, type: "ask_rematch", actionId: "a1" },
      { ...ENVELOPE, type: "answer_rematch", actionId: "a1", answer: "no" },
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
