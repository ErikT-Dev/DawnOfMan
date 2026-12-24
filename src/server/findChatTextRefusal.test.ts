import { describe, expect, it } from "vitest";
import { cleanChatText } from "./cleanChatText";
import { findChatTextRefusal } from "./findChatTextRefusal";

const FAMILY = "\u{1F468}\u200D\u{1F469}\u200D\u{1F467}";

describe("the text of a chat message", () => {
  it("is one line after cleaning, whatever control characters were typed", () => {
    expect(cleanChatText("\u0000 a\r\nb\u0085c\u2028d\u001B\t")).toBe("a  b c d");
  });

  it("cannot change the direction of text, and keeps emoji families and right-to-left letters", () => {
    expect(cleanChatText("you \u202Eevil\u202C\u2066x\u2069")).toBe("you  evil  x");
    expect(cleanChatText(`${FAMILY} \u05D0\u200F!`)).toBe(`${FAMILY} \u05D0\u200F!`);
    expect(findChatTextRefusal(cleanChatText("\u202E"))).toBe("message_empty");
  });

  it("counts what the player sees as one character once, also with letters and marks", () => {
    expect(findChatTextRefusal(FAMILY.repeat(44))).toBeNull();
    expect(findChatTextRefusal("e\u0301".repeat(200))).toBeNull();
    expect(findChatTextRefusal("e\u0301".repeat(201))).toBe("message_too_long");
  });

  it("may be 800 bytes but not 801", () => {
    const letters = "\u{1F600}".repeat(199);
    expect(findChatTextRefusal(`${letters}\u{1F600}`)).toBeNull();
    expect(findChatTextRefusal(`${letters}e\u0301\u0302`)).toBe("message_too_long");
  });

  it("is empty when it holds nothing the players could see", () => {
    expect(["", "\u200B", "\u200D \u2060", "\u3164"].map(findChatTextRefusal)).toEqual(
      Array(4).fill("message_empty"),
    );
  });
});
