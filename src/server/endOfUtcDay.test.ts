import { describe, expect, it } from "vitest";
import { endOfUtcDay } from "./endOfUtcDay";

const NEXT_MIDNIGHT = Date.UTC(2026, 11, 24);

describe("endOfUtcDay", () => {
  it.each([
    ["the first moment of a day", Date.UTC(2026, 11, 23)],
    ["the last moment of a day", NEXT_MIDNIGHT - 1],
  ])("gives the midnight after %s", (situation, at) => {
    expect(endOfUtcDay(at)).toBe(NEXT_MIDNIGHT);
  });
});
