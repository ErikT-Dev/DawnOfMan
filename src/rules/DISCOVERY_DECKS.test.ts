import { describe, expect, it } from "vitest";
import { readYamlList } from "../../tools/rulebook/readYamlList.ts";
import { DISCOVERY_DECKS } from "../shared/DISCOVERY_DECKS";

function techsOf(techs: unknown): ReadonlyArray<unknown> {
  return Array.isArray(techs)
    ? techs.map((tech: unknown) =>
        typeof tech === "object" && tech !== null
          ? {
              name: "name" in tech ? tech.name : undefined,
              effect: "effect" in tech ? tech.effect : undefined,
              unlocks: "unlocks" in tech ? tech.unlocks : [],
            }
          : undefined,
      )
    : [];
}

describe("DISCOVERY_DECKS", () => {
  it("holds the number, age and techs of every card in the card data", () => {
    const fromData = readYamlList("harness/spec/data/cards.yaml", "cards").map((entry) => ({
      card: entry["card"],
      age: entry["age"],
      techs: techsOf(entry["discoveries"]),
    }));
    const inDecks = DISCOVERY_DECKS.flatMap((deck, age) =>
      deck.map(({ card, techs }) => ({ card, age, techs })),
    ).sort((first, second) => first.card - second.card);
    expect(inDecks).toEqual(fromData);
  });
});
