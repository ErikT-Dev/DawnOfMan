import { describe, expect, it } from "vitest";
import { isValidEmail } from "./isValidEmail";

describe("an email address", () => {
  it.each([
    ["with one dot after the at sign", "ann@example.com"],
    ["with a plus part and dots", "ann.b+games@mail.example.co.uk"],
    ["of 254 characters", `${"a".repeat(242)}@example.com`],
  ])("is valid %s", (situation, email) => {
    expect(isValidEmail(email)).toBe(true);
  });

  it.each([
    ["when empty", ""],
    ["without an at sign", "ann.example.com"],
    ["with two at signs", "ann@home@example.com"],
    ["with nothing before the at sign", "@example.com"],
    ["with nothing after the at sign", "ann@"],
    ["without a dot after the at sign", "ann.b@example"],
    ["with its only dot at the start of the domain", "ann@.com"],
    ["with its only dot at the end", "ann@example."],
    ["with a space", "ann b@example.com"],
    ["with a line break", "ann@example.com\nBcc:bob@example.com"],
    ["of 255 characters", `${"a".repeat(243)}@example.com`],
  ])("is not valid %s", (situation, email) => {
    expect(isValidEmail(email)).toBe(false);
  });
});
