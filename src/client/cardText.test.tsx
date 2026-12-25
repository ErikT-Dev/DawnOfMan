import { describe, expect, it } from "vitest";
import { cardText } from "./cardText";

describe("cardText", () => {
  it("writes the units on a card without brackets, several of them in the plural", () => {
    expect(
      [
        "Ability: tap [Human] +2 Food",
        "Master: when 2 of your [Human] were connected +1 Culture",
        "Increase Influence count by 1 once you have 3 [Human]",
        "[Leader] and all [Human] connected to [Leader] +1 Strength",
        "One [Warrior] can move second time for -2 Action",
      ].map(cardText),
    ).toEqual([
      "Ability: tap Human +2 Food",
      "Master: when 2 of your Humans were connected +1 Culture",
      "Increase Influence count by 1 once you have 3 Humans",
      "Leader and all Humans connected to Leader +1 Strength",
      "One Warrior can move second time for -2 Action",
    ]);
  });
});
