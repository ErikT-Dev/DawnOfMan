import { describe, expect, it } from "vitest";
import { clockScaleOf } from "./clockScaleOf";
import { startRoomMatch } from "./startRoomMatch";
import type { AccountId } from "../shared/AccountId";
import { ACCOUNT_ID_SCHEMA } from "../shared/ACCOUNT_ID_SCHEMA";
import * as v from "valibot";

const PLAYERS: ReadonlyArray<AccountId> = ["ann", "bob"].map((id) =>
  v.parse(ACCOUNT_ID_SCHEMA, id),
);

describe("the clock scale of a Worker", () => {
  it("reads a positive CLOCK_SCALE variable", () => {
    expect(clockScaleOf({ CLOCK_SCALE: "0.05" })).toBe(0.05);
  });

  it("keeps the real clock without the variable or with a value that is not a positive number", () => {
    expect(
      [
        {},
        { CLOCK_SCALE: "" },
        { CLOCK_SCALE: "fast" },
        { CLOCK_SCALE: "0" },
        { CLOCK_SCALE: "-2" },
        { CLOCK_SCALE: 0.5 },
      ].map(clockScaleOf),
    ).toEqual([1, 1, 1, 1, 1, 1]);
  });

  it("is saved with the match's setup and used by the match", () => {
    const { setup, room } = startRoomMatch(PLAYERS, 1, 0, 0.05);
    expect(setup.clockScale).toBe(0.05);
    expect(room.state.clockScale).toBe(0.05);
  });
});
