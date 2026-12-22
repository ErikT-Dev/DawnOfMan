import { describe, expect, it } from "vitest";
import { liveTimeBankMsOf } from "./liveTimeBankMsOf";

const CLOCK = { kind: "turn", seat: 1, deadline: 216_000, freeTimeEndsAt: 75_000 } as const;
const TRIBE = { seat: 1, timeBankMs: 900_000 } as const;

describe("liveTimeBankMsOf", () => {
  it("keeps the bank whole during the free time", () => {
    expect(liveTimeBankMsOf(TRIBE, CLOCK, 75_000)).toBe(900_000);
  });

  it("counts the bank down after the free time", () => {
    expect(liveTimeBankMsOf(TRIBE, CLOCK, 100_500)).toBe(874_500);
  });

  it("stops counting at the deadline", () => {
    expect(liveTimeBankMsOf(TRIBE, CLOCK, 400_000)).toBe(759_000);
  });

  it("never goes below zero", () => {
    expect(liveTimeBankMsOf({ seat: 1, timeBankMs: 10_000 }, CLOCK, 200_000)).toBe(0);
  });

  it("keeps the bank of a tribe whose clock does not run", () => {
    expect(liveTimeBankMsOf({ seat: 2, timeBankMs: 500_000 }, CLOCK, 200_000)).toBe(500_000);
    expect(liveTimeBankMsOf(TRIBE, null, 200_000)).toBe(900_000);
  });
});
