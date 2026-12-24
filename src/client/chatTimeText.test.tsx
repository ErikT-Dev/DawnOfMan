import { describe, expect, it } from "vitest";
import { chatTimeText } from "./chatTimeText";

const NOW = new Date(2026, 11, 24, 18, 30).getTime();

describe("chatTimeText", () => {
  it("gives the time of a message of today", () => {
    expect(chatTimeText(new Date(2026, 11, 24, 9, 5).getTime(), NOW)).toBe("09:05");
  });

  it("adds the day of an older message", () => {
    expect(chatTimeText(new Date(2026, 11, 22, 21, 40).getTime(), NOW)).toBe("22 Dec, 21:40");
  });
});
