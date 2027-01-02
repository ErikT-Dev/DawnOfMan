import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { GAME_ACTION_SCHEMA } from "./GAME_ACTION_SCHEMA";

describe("the logged action schema", () => {
  it("reads a logged trade", () => {
    const action = { type: "trade", with: 2, gain: "Action", by: 1, receivedAt: 0 };
    expect(v.parse(GAME_ACTION_SCHEMA, action)).toEqual(action);
  });

  it("reads a logged steal that made room for its gain", () => {
    const action = { type: "steal_card", card: 5, makeRoom: "Production", by: 2, receivedAt: 0 };
    expect(v.parse(GAME_ACTION_SCHEMA, action)).toEqual(action);
  });

  it("reads a logged discovery with its choice", () => {
    const action = {
      type: "discover",
      techs: ["Shamanism", "Psychedelics"],
      choices: { Shamanism: "Culture +1 Culture" },
      by: 1,
      receivedAt: 0,
    };
    expect(v.parse(GAME_ACTION_SCHEMA, action)).toEqual(action);
  });

  it("reads a logged mastering of an age", () => {
    const action = { type: "master", target: { kind: "age", age: 1 }, by: 1, receivedAt: 0 };
    expect(v.parse(GAME_ACTION_SCHEMA, action)).toEqual(action);
  });

  it("reads a logged use of an ability that taps a unit", () => {
    const action = { type: "use_ability", tech: "Wide Diet", unit: "0,0", by: 1, receivedAt: 0 };
    expect(v.parse(GAME_ACTION_SCHEMA, action)).toEqual(action);
  });

  it("reads the logged steps of a scouting", () => {
    const steps = [
      { type: "start_scouting", unit: "0,0", at: "1,0", by: 1, receivedAt: 0 },
      { type: "uncover", at: "1,-1", by: 1, receivedAt: 0 },
      { type: "finish_scouting", moveTo: "1,0", by: 1, receivedAt: 0 },
    ];
    expect(steps.map((step) => v.parse(GAME_ACTION_SCHEMA, step))).toEqual(steps);
  });

  it("reads a logged change of the order", () => {
    const action = { type: "change_order", order: [2, 1], by: 2, receivedAt: 0 };
    expect(v.parse(GAME_ACTION_SCHEMA, action)).toEqual(action);
  });

  it("reads a logged Undo", () => {
    const action = { type: "undo", by: 2, receivedAt: 0 };
    expect(v.parse(GAME_ACTION_SCHEMA, action)).toEqual(action);
  });

  it("reads a logged escape", () => {
    const action = { type: "escape", path: ["2,0", "3,0"], by: 2, receivedAt: 0 };
    expect(v.parse(GAME_ACTION_SCHEMA, action)).toEqual(action);
  });

  it("reads a logged time-out with the time the room made it", () => {
    const action = { type: "time_out", by: 2, receivedAt: 1_700_000_300_000 };
    expect(v.parse(GAME_ACTION_SCHEMA, action)).toEqual(action);
  });

  it("reads a logged closing and continuing of the match", () => {
    for (const type of ["close_match", "continue_match"]) {
      const action = { type, by: 1, receivedAt: 1_700_000_300_000 };
      expect(v.parse(GAME_ACTION_SCHEMA, action)).toEqual(action);
    }
  });

  it("reads a logged leaving of players who left together", () => {
    const action = { type: "leave_match", by: 2, seats: [2, 3], receivedAt: 1_700_000_300_000 };
    expect(v.parse(GAME_ACTION_SCHEMA, action)).toEqual(action);
  });

  it("refuses a logged action without the time it was received", () => {
    expect(v.safeParse(GAME_ACTION_SCHEMA, { type: "end_turn", by: 1 }).success).toBe(false);
  });
});
