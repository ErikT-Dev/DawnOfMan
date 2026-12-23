import { describe, expect, it } from "vitest";
import { emailKeyOf } from "./emailKeyOf";

describe("comparing two email addresses", () => {
  it.each([
    ["capital letters", "ANN@Example.com", "ann@example.com"],
    ["a plus part", "ann+games@example.com", "ann@example.com"],
    ["a plus part with another plus", "ann+games+more@example.com", "ann@example.com"],
    ["dots in a gmail address", "ann.brown@gmail.com", "annbrown@gmail.com"],
    ["the googlemail domain", "Ann.Brown+x@GoogleMail.com", "annbrown@gmail.com"],
  ])("ignores %s", (difference, one, other) => {
    expect(emailKeyOf(one)).toBe(emailKeyOf(other));
  });

  it.each([
    ["dots in an address that is not gmail", "ann.brown@example.com", "annbrown@example.com"],
    ["the domain", "ann@example.com", "ann@example.org"],
    ["a plus sign after the at sign", "ann@a+b.com", "ann@a.com"],
  ])("minds %s", (difference, one, other) => {
    expect(emailKeyOf(one)).not.toBe(emailKeyOf(other));
  });
});
