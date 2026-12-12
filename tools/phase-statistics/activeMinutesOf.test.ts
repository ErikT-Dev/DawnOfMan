import { describe, expect, it } from "vitest";
import { activeMinutesOf } from "./activeMinutesOf.ts";
import type { TranscriptEntry } from "./TranscriptEntry.ts";

const MINUTE = 60_000;

function entryAt(minute: number, isAfterOwnerWait = false): TranscriptEntry {
  return {
    timestamp: minute * MINUTE,
    branch: "b",
    model: "",
    messageId: "",
    usage: null,
    isAfterOwnerWait,
  };
}

describe("active minutes", () => {
  it("counts gaps of up to 10 minutes and leaves out longer ones", () => {
    expect(activeMinutesOf([[entryAt(0), entryAt(5), entryAt(30), entryAt(38)]])).toBe(13);
  });

  it("leaves out the time until the owner answers", () => {
    expect(activeMinutesOf([[entryAt(0), entryAt(4, true), entryAt(6)]])).toBe(2);
  });

  it("counts time when coordinator and helper work at once only once", () => {
    expect(
      activeMinutesOf([
        [entryAt(0), entryAt(6)],
        [entryAt(3), entryAt(9)],
      ]),
    ).toBe(9);
  });
});
